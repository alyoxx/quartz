import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { INITIAL_ENGINES } from './src/data/engines';
import { generateLinuxProject } from './src/utils/linuxCodeGenerator';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface SearchResultItem {
  id: string;
  source: string;
  title: string;
  url: string;
  snippet: string;
  meta?: string;
}

async function fetchJsonWithTimeout<T>(url: string, headers: Record<string, string> = {}): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'QuartzLinuxBrowser/1.0 (+https://quartz-browser.local)',
        ...headers,
      },
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const PORT = 3000;

  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/install-quartz.sh', (req, res) => {
    const lang = req.query.lang === 'c' ? 'c' : 'rust';
    const dark = req.query.theme !== 'light';
    const project = generateLinuxProject(
      INITIAL_ENGINES,
      'duckduckgo',
      {
        processModel: 'shared',
        allocator: 'mimalloc',
        sleepSeconds: 60,
        adShield: true,
        waylandZeroCopy: true,
        disableWebGL: true,
        cacheLimitMb: 64,
        accentPreset: 'blue',
        extensions: {
          cookieKiller: true,
          forceDarkWeb: false,
          rocketZeroJs: false,
        },
      },
      lang,
      dark
    );
    res.setHeader('Content-Type', 'text/x-shellscript; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="install-quartz.sh"');
    res.send(project.installerCode);
  });

  app.get('/api/search', async (req, res) => {
    const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const engine = typeof req.query.engine === 'string' ? req.query.engine.trim() : 'meta';
    const lang = typeof req.query.lang === 'string' && req.query.lang === 'en' ? 'en' : 'ar';

    if (!rawQuery) {
      res.status(400).json({ error: 'Query is required', results: [], latencyMs: 0 });
      return;
    }

    const query = rawQuery.slice(0, 200);
    const encoded = encodeURIComponent(query);
    const startedAt = Date.now();

    const hasArabic = /[\u0600-\u06FF]/.test(query);
    const wikiLang = hasArabic ? 'ar' : lang === 'ar' ? 'en' : 'en';

    const tasks = {
      wiki: fetchJsonWithTimeout<{
        query?: {
          search?: Array<{ pageid: number; title: string; snippet: string }>;
        };
      }>(
        `https://${wikiLang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encoded}&utf8=&format=json&srlimit=4`
      ),
      ddg: fetchJsonWithTimeout<{
        AbstractText?: string;
        AbstractURL?: string;
        Heading?: string;
        RelatedTopics?: Array<{ Text?: string; FirstURL?: string }>;
      }>(`https://api.duckduckgo.com/?q=${encoded}&format=json&no_html=1&skip_disambig=1`),
      github:
        engine === 'github' || engine === 'meta'
          ? fetchJsonWithTimeout<{
              items?: Array<{
                id: number;
                full_name: string;
                html_url: string;
                description: string | null;
                stargazers_count: number;
                language: string | null;
              }>;
            }>(`https://api.github.com/search/repositories?q=${encoded}&sort=stars&per_page=3`, {
              Accept: 'application/vnd.github+json',
            })
          : Promise.resolve(null),
      hn:
        engine === 'meta' || engine === 'hn'
          ? fetchJsonWithTimeout<{
              hits?: Array<{
                objectID: string;
                title: string;
                url: string | null;
                points: number | null;
                num_comments: number | null;
              }>;
            }>(`https://hn.algolia.com/api/v1/search?query=${encoded}&tags=story&hitsPerPage=3`)
          : Promise.resolve(null),
    };

    const [wikiData, ddgData, githubData, hnData] = await Promise.all([
      tasks.wiki,
      tasks.ddg,
      tasks.github,
      tasks.hn,
    ]);

    const results: SearchResultItem[] = [];

    if (ddgData?.AbstractText && ddgData.AbstractURL) {
      results.push({
        id: 'ddg-abstract',
        source: 'DuckDuckGo Instant',
        title: ddgData.Heading || query,
        url: ddgData.AbstractURL,
        snippet: ddgData.AbstractText,
        meta: 'Instant Answer',
      });
    }

    if (ddgData?.RelatedTopics) {
      for (const topic of ddgData.RelatedTopics.slice(0, 2)) {
        if (topic.Text && topic.FirstURL) {
          results.push({
            id: `ddg-${results.length}`,
            source: 'DuckDuckGo',
            title: topic.Text.split(' - ')[0] || topic.Text.slice(0, 60),
            url: topic.FirstURL,
            snippet: topic.Text,
          });
        }
      }
    }

    if (wikiData?.query?.search) {
      for (const item of wikiData.query.search) {
        const cleanSnippet = item.snippet.replace(/<[^>]+>/g, '');
        results.push({
          id: `wiki-${item.pageid}`,
          source: `Wikipedia (${wikiLang.toUpperCase()})`,
          title: item.title,
          url: `https://${wikiLang}.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`,
          snippet: cleanSnippet,
        });
      }
    }

    if (githubData?.items) {
      for (const repo of githubData.items) {
        results.push({
          id: `gh-${repo.id}`,
          source: 'GitHub',
          title: repo.full_name,
          url: repo.html_url,
          snippet: repo.description || 'Open-source repository on GitHub.',
          meta: `${repo.stargazers_count.toLocaleString()} ★${repo.language ? ` · ${repo.language}` : ''}`,
        });
      }
    }

    if (hnData?.hits) {
      for (const hit of hnData.hits) {
        if (!hit.title) continue;
        results.push({
          id: `hn-${hit.objectID}`,
          source: 'Hacker News',
          title: hit.title,
          url: hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
          snippet: `${hit.points ?? 0} points · ${hit.num_comments ?? 0} comments`,
          meta: 'Tech Discussion',
        });
      }
    }

    const latencyMs = Date.now() - startedAt;
    res.json({ query, engine, results, latencyMs });
  });

  if (process.env.NODE_ENV !== 'production') {
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: !disableHmr,
        ws: disableHmr ? false : { server: httpServer },
      },
      appType: 'spa',
    });
    if (disableHmr) {
      app.get('/@vite/client', (_req, res) => {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.send(`const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return \`\${pathname}?\${queryToInject}\${search ? '&' + search.slice(1) : ''}\${hash || ''}\`;
}
export class ErrorOverlay extends HTMLElement {}
`);
      });
    }
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Quartz server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
