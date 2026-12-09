import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Clock,
  Columns2,
  Command,
  ExternalLink,
  Globe,
  Layers,
  PanelLeft,
  Pin,
  Plus,
  Puzzle,
  RotateCcw,
  RotateCw,
  Search,
  Shield,
  ShieldCheck,
  Snowflake,
  Star,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { READER_ARTICLES, SPEED_DIAL_SHORTCUTS } from '../data/engines';
import {
  BookmarkItem,
  BrowserTab,
  EngineId,
  HistoryEntry,
  Locale,
  MemoryConfig,
  SearchEngine,
  SearchResultItem,
  TabSnapshot,
  WorkspaceId,
} from '../types/browser';

interface QuartzBrowserWorkspaceProps {
  locale: Locale;
  engines: SearchEngine[];
  defaultEngineId: EngineId;
  onSelectDefaultEngine: (id: EngineId) => void;
  memoryConfig: MemoryConfig;
  onToggleShield: () => void;
  onToggleExtension: (key: keyof MemoryConfig['extensions']) => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

const BACKDROP_URL = '/src/assets/images/quartz_tab_backdrop_1796778202949.jpg';
const BOOKMARKS_KEY = 'quartz_bookmarks_v2';
const HISTORY_KEY = 'quartz_history_v2';

const DEFAULT_BOOKMARKS: BookmarkItem[] = [
  {
    id: 'bm-arch',
    title: 'ArchWiki',
    url: 'quartz://search?engine=archwiki&q=Wayland',
    kind: 'search',
    query: 'Wayland',
    engineId: 'archwiki',
    createdAt: 1,
  },
  {
    id: 'bm-gh',
    title: 'GitHub Rust GTK4',
    url: 'quartz://search?engine=github&q=gtk4-rs',
    kind: 'search',
    query: 'gtk4-rs',
    engineId: 'github',
    createdAt: 2,
  },
  {
    id: 'bm-mem',
    title: 'هندسة الذاكرة',
    url: 'quartz.linux/docs/memory',
    kind: 'article',
    articleId: 'webkit-architecture',
    engineId: 'meta',
    createdAt: 3,
  },
  {
    id: 'bm-wiki',
    title: 'Wikipedia Linux',
    url: 'quartz://search?engine=wikipedia&q=Linux',
    kind: 'search',
    query: 'Linux',
    engineId: 'wikipedia',
    createdAt: 4,
  },
];

export const QuartzBrowserWorkspace: React.FC<QuartzBrowserWorkspaceProps> = ({
  locale,
  engines,
  defaultEngineId,
  onSelectDefaultEngine,
  memoryConfig,
  onToggleShield,
  onToggleExtension,
  darkMode,
  onToggleTheme,
}) => {
  const isAr = locale === 'ar';
  const enabledEngines = useMemo(() => engines.filter((e) => e.enabled), [engines]);

  const [workspace, setWorkspace] = useState<WorkspaceId>('personal');
  const [tabs, setTabs] = useState<BrowserTab[]>([
    {
      id: 'tab-home',
      workspace: 'personal',
      title: isAr ? 'صفحة البداية' : 'Start Page',
      url: 'quartz://start',
      kind: 'newtab',
      engineId: defaultEngineId,
      activeRamMb: 12.4,
      frozen: false,
      pinned: true,
      lastActiveAt: Date.now(),
      historyBack: [],
      historyForward: [],
    },
    {
      id: 'tab-arch',
      workspace: 'personal',
      title: isAr ? 'هندسة الذاكرة في Quartz' : 'Quartz Memory Architecture',
      url: 'quartz.linux/docs/memory',
      kind: 'article',
      engineId: 'meta',
      articleId: 'webkit-architecture',
      activeRamMb: 14.2,
      frozen: false,
      lastActiveAt: Date.now() - 40000,
      historyBack: [],
      historyForward: [],
    },
    {
      id: 'tab-work-1',
      workspace: 'work',
      title: isAr ? 'تبويب العمل' : 'Work Start',
      url: 'quartz://start',
      kind: 'newtab',
      engineId: defaultEngineId,
      activeRamMb: 0.4,
      frozen: true,
      lastActiveAt: Date.now() - 90000,
      historyBack: [],
      historyForward: [],
    },
    {
      id: 'tab-dev-1',
      workspace: 'dev',
      title: 'Rust WebKitGTK · GitHub',
      url: 'quartz://search?engine=github&q=webkit6+gtk4+rust',
      kind: 'search',
      engineId: 'github',
      query: 'webkit6 gtk4 rust',
      activeRamMb: 0.4,
      frozen: true,
      lastActiveAt: Date.now() - 120000,
      results: [
        {
          id: 'init-1',
          source: 'GitHub',
          title: 'gtk-rs/gtk4-rs',
          url: 'https://github.com/gtk-rs/gtk4-rs',
          snippet: 'Safe Rust bindings for GTK4 and Wayland native Linux applications.',
          meta: '1,940 ★ · Rust',
        },
        {
          id: 'init-2',
          source: 'Wikipedia (EN)',
          title: 'WebKit',
          url: 'https://en.wikipedia.org/wiki/WebKit',
          snippet: 'Lightweight open-source browser engine powering Safari and WebKitGTK on Linux.',
        },
      ],
      searchLatencyMs: 142,
      historyBack: [],
      historyForward: [],
    },
  ]);

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_BOOKMARKS;
  });

  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [closedTabs, setClosedTabs] = useState<BrowserTab[]>([]);
  const [activeTabId, setActiveTabId] = useState<string>('tab-home');
  const [secondaryTabId, setSecondaryTabId] = useState<string>('tab-arch');
  const [splitView, setSplitView] = useState<boolean>(false);
  const [verticalSidebar, setVerticalSidebar] = useState<boolean>(false);
  const [showBookmarksBar, setShowBookmarksBar] = useState<boolean>(true);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState<boolean>(false);
  const [readerMode, setReaderMode] = useState<boolean>(false);
  const [compactChrome, setCompactChrome] = useState<boolean>(false);
  const [expandedWindow, setExpandedWindow] = useState<boolean>(false);
  const [omniboxValue, setOmniboxValue] = useState<string>('');
  const [engineDropdownOpen, setEngineDropdownOpen] = useState<boolean>(false);
  const [extensionsOpen, setExtensionsOpen] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [commandInput, setCommandInput] = useState<string>('');
  const [backdropFailed, setBackdropFailed] = useState<boolean>(false);
  const omniboxRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(historyEntries.slice(0, 40)));
    } catch {
      // ignore
    }
  }, [historyEntries]);

  const workspaceTabs = useMemo(
    () => tabs.filter((t) => t.workspace === workspace),
    [tabs, workspace]
  );

  const activeTab =
    workspaceTabs.find((t) => t.id === activeTabId) || workspaceTabs[0] || tabs[0];
  const secondaryTab =
    tabs.find((t) => t.id === secondaryTabId && t.id !== activeTab.id) ||
    workspaceTabs.find((t) => t.id !== activeTab.id) ||
    tabs.find((t) => t.id !== activeTab.id);

  useEffect(() => {
    if (activeTab.kind === 'newtab') {
      setOmniboxValue('');
    } else if (activeTab.kind === 'search') {
      setOmniboxValue(activeTab.query || activeTab.url);
    } else {
      setOmniboxValue(activeTab.url);
    }
  }, [activeTab.id, activeTab.kind, activeTab.query, activeTab.url]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setShowBookmarksBar((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setShowHistoryDrawer((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
        setEngineDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const computeTabRam = (kind: BrowserTab['kind'], frozen: boolean): number => {
    if (frozen) return 0.4;
    if (memoryConfig.extensions.rocketZeroJs) return 1.8;
    const base =
      kind === 'newtab' ? 11.2 : kind === 'article' ? 14.6 : kind === 'webpage' ? 17.8 : 16.4;
    const modelMult = memoryConfig.processModel === 'shared' ? 1.0 : 1.45;
    const shieldMult = memoryConfig.adShield ? 0.65 : 1.15;
    return Number((base * modelMult * shieldMult).toFixed(1));
  };

  const totalBrowserRamMb = useMemo(() => {
    const baseShell =
      memoryConfig.allocator === 'mimalloc'
        ? 13.8
        : memoryConfig.allocator === 'jemalloc'
          ? 16.0
          : 20.5;
    const tabsTotal = tabs.reduce(
      (sum, tab) => sum + (tab.frozen ? 0.4 : computeTabRam(tab.kind, false)),
      0
    );
    return Number((baseShell + tabsTotal).toFixed(1));
  }, [tabs, memoryConfig]);

  const frozenCount = tabs.filter((t) => t.frozen).length;

  const detectedBangEngine = useMemo(() => {
    const trimmed = omniboxValue.trim().toLowerCase();
    return enabledEngines.find(
      (eng) => trimmed === eng.bang || trimmed.startsWith(`${eng.bang} `)
    );
  }, [omniboxValue, enabledEngines]);

  const activeEngine =
    detectedBangEngine ||
    enabledEngines.find((e) => e.id === (activeTab.engineId || defaultEngineId)) ||
    enabledEngines[0] ||
    engines[0];

  const isCurrentBookmarked = bookmarks.some((b) => b.url === activeTab.url);

  const snapshotOf = (t: BrowserTab): TabSnapshot => ({
    kind: t.kind,
    title: t.title,
    url: t.url,
    engineId: t.engineId,
    query: t.query,
    articleId: t.articleId,
    results: t.results,
    searchLatencyMs: t.searchLatencyMs,
  });

  const recordHistory = (entry: Omit<HistoryEntry, 'id' | 'visitedAt'>) => {
    setHistoryEntries((prev) => [
      { ...entry, id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, visitedAt: Date.now() },
      ...prev.filter((h) => h.url !== entry.url).slice(0, 39),
    ]);
  };

  const switchWorkspace = (ws: WorkspaceId) => {
    setWorkspace(ws);
    const existing = tabs.filter((t) => t.workspace === ws);
    if (existing.length > 0) {
      activateTab(existing[0].id);
    } else {
      const id = `tab-${Date.now()}`;
      setTabs((prev) => [
        ...prev,
        {
          id,
          workspace: ws,
          title: isAr ? 'صفحة البداية' : 'Start Page',
          url: 'quartz://start',
          kind: 'newtab',
          engineId: defaultEngineId,
          activeRamMb: computeTabRam('newtab', false),
          frozen: false,
          lastActiveAt: Date.now(),
          historyBack: [],
          historyForward: [],
        },
      ]);
      setActiveTabId(id);
    }
  };

  const activateTab = (tabId: string) => {
    setTabs((prev) =>
      prev.map((t) =>
        t.id === tabId
          ? {
              ...t,
              frozen: false,
              lastActiveAt: Date.now(),
              activeRamMb: computeTabRam(t.kind, false),
            }
          : t
      )
    );
    setActiveTabId(tabId);
  };

  const createNewTab = (targetWs = workspace) => {
    const newId = `tab-${Date.now()}`;
    const newTab: BrowserTab = {
      id: newId,
      workspace: targetWs,
      title: isAr ? 'تبويب جديد' : 'Start Page',
      url: 'quartz://start',
      kind: 'newtab',
      engineId: defaultEngineId,
      activeRamMb: computeTabRam('newtab', false),
      frozen: false,
      lastActiveAt: Date.now(),
      historyBack: [],
      historyForward: [],
    };
    setTabs((prev) => [...prev, newTab]);
    setActiveTabId(newId);
    setTimeout(() => omniboxRef.current?.focus(), 40);
  };

  const closeTab = (tabId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const closing = tabs.find((t) => t.id === tabId);
    if (closing && closing.kind !== 'newtab') {
      setClosedTabs((prev) => [closing, ...prev.slice(0, 9)]);
    }

    const wsRemaining = tabs.filter((t) => t.workspace === workspace && t.id !== tabId);
    if (wsRemaining.length === 0) {
      const freshId = `tab-${Date.now()}`;
      setTabs((prev) => [
        ...prev.filter((t) => t.id !== tabId),
        {
          id: freshId,
          workspace,
          title: isAr ? 'صفحة البداية' : 'Start Page',
          url: 'quartz://start',
          kind: 'newtab',
          engineId: defaultEngineId,
          activeRamMb: computeTabRam('newtab', false),
          frozen: false,
          pinned: true,
          lastActiveAt: Date.now(),
          historyBack: [],
          historyForward: [],
        },
      ]);
      setActiveTabId(freshId);
      return;
    }

    setTabs((prev) => prev.filter((t) => t.id !== tabId));
    if (activeTabId === tabId) {
      setActiveTabId(wsRemaining[wsRemaining.length - 1].id);
    }
  };

  const reopenClosedTab = () => {
    if (closedTabs.length === 0) return;
    const [last, ...rest] = closedTabs;
    setClosedTabs(rest);
    const restored: BrowserTab = {
      ...last,
      id: `tab-${Date.now()}`,
      workspace,
      frozen: false,
      lastActiveAt: Date.now(),
    };
    setTabs((prev) => [...prev, restored]);
    setActiveTabId(restored.id);
  };

  const togglePinTab = (tabId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTabs((prev) => prev.map((t) => (t.id === tabId ? { ...t, pinned: !t.pinned } : t)));
  };

  const freezeIdleTabs = () => {
    setTabs((prev) =>
      prev.map((t) =>
        t.id === activeTab.id || (splitView && t.id === secondaryTabId)
          ? t
          : { ...t, frozen: true, activeRamMb: 0.4 }
      )
    );
  };

  const goBack = () => {
    const stack = activeTab.historyBack || [];
    if (stack.length === 0) return;
    const previous = stack[stack.length - 1];
    const currentSnap = snapshotOf(activeTab);
    setTabs((prev) =>
      prev.map((t) =>
        t.id === activeTab.id
          ? {
              ...t,
              ...previous,
              frozen: false,
              activeRamMb: computeTabRam(previous.kind, false),
              historyBack: stack.slice(0, -1),
              historyForward: [currentSnap, ...(t.historyForward || [])],
            }
          : t
      )
    );
  };

  const goForward = () => {
    const fwd = activeTab.historyForward || [];
    if (fwd.length === 0) return;
    const nextSnap = fwd[0];
    const currentSnap = snapshotOf(activeTab);
    setTabs((prev) =>
      prev.map((t) =>
        t.id === activeTab.id
          ? {
              ...t,
              ...nextSnap,
              frozen: false,
              activeRamMb: computeTabRam(nextSnap.kind, false),
              historyBack: [...(t.historyBack || []), currentSnap],
              historyForward: fwd.slice(1),
            }
          : t
      )
    );
  };

  const toggleBookmarkCurrent = () => {
    if (activeTab.kind === 'newtab') return;
    if (isCurrentBookmarked) {
      setBookmarks((prev) => prev.filter((b) => b.url !== activeTab.url));
    } else {
      setBookmarks((prev) => [
        {
          id: `bm-${Date.now()}`,
          title: activeTab.title,
          url: activeTab.url,
          kind: activeTab.kind,
          query: activeTab.query,
          engineId: activeTab.engineId,
          articleId: activeTab.articleId,
          createdAt: Date.now(),
        },
        ...prev,
      ]);
    }
  };

  const openArticleInTab = (articleId: string, targetTabId = activeTab.id) => {
    const article = READER_ARTICLES.find((a) => a.id === articleId);
    if (!article) return;
    const title = isAr ? article.titleAr : article.titleEn;
    setTabs((prev) =>
      prev.map((t) => {
        if (t.id !== targetTabId) return t;
        const back = t.kind === 'newtab' && (t.historyBack || []).length === 0 ? [snapshotOf(t)] : [...(t.historyBack || []), snapshotOf(t)];
        return {
          ...t,
          kind: 'article',
          articleId,
          title,
          url: article.domain,
          frozen: false,
          lastActiveAt: Date.now(),
          activeRamMb: computeTabRam('article', false),
          historyBack: back,
          historyForward: [],
        };
      })
    );
    recordHistory({
      title,
      url: article.domain,
      kind: 'article',
      articleId,
      engineId: 'meta',
    });
  };

  const runSearchOrUrl = async (
    rawInput: string,
    forcedEngineId?: EngineId,
    targetTabId = activeTab.id
  ) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    // Check if direct URL or domain
    const looksLikeDomain =
      trimmed.startsWith('http://') ||
      trimmed.startsWith('https://') ||
      (/^[^\s]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed) && !trimmed.startsWith('!'));

    if (looksLikeDomain) {
      const normalizedUrl =
        trimmed.startsWith('http://') || trimmed.startsWith('https://')
          ? trimmed
          : `https://${trimmed}`;
      let hostTitle = normalizedUrl;
      try {
        hostTitle = new URL(normalizedUrl).hostname.replace(/^www\./, '');
      } catch {
        // keep normalizedUrl
      }

      setTabs((prev) =>
        prev.map((t) =>
          t.id === targetTabId
            ? {
                ...t,
                kind: 'webpage',
                title: hostTitle,
                url: normalizedUrl,
                query: hostTitle,
                frozen: false,
                isLoading: true,
                lastActiveAt: Date.now(),
                activeRamMb: computeTabRam('webpage', false),
                historyBack: [...(t.historyBack || []), snapshotOf(t)],
                historyForward: [],
              }
            : t
        )
      );

      recordHistory({
        title: hostTitle,
        url: normalizedUrl,
        kind: 'webpage',
        query: hostTitle,
        engineId: 'meta',
      });

      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(hostTitle)}&engine=meta&lang=${locale}`
        );
        const data = res.ok
          ? ((await res.json()) as { results: SearchResultItem[]; latencyMs: number })
          : { results: [], latencyMs: 0 };
        setTabs((prev) =>
          prev.map((t) =>
            t.id === targetTabId
              ? { ...t, isLoading: false, results: data.results, searchLatencyMs: data.latencyMs }
              : t
          )
        );
      } catch {
        setTabs((prev) =>
          prev.map((t) => (t.id === targetTabId ? { ...t, isLoading: false, results: [] } : t))
        );
      }
      return;
    }

    let chosenEngineId: EngineId = forcedEngineId || activeEngine.id;
    let cleanQuery = trimmed;

    for (const eng of enabledEngines) {
      if (trimmed.toLowerCase().startsWith(`${eng.bang} `)) {
        chosenEngineId = eng.id;
        cleanQuery = trimmed.slice(eng.bang.length + 1).trim();
        break;
      }
    }

    if (!cleanQuery) return;
    const chosenEngine = engines.find((e) => e.id === chosenEngineId) || activeEngine;
    const searchUrl = `quartz://search?engine=${chosenEngineId}&q=${encodeURIComponent(cleanQuery)}`;
    const tabTitle = `${cleanQuery} · ${chosenEngine.name}`;

    setTabs((prev) =>
      prev.map((t) =>
        t.id === targetTabId
          ? {
              ...t,
              kind: 'search',
              query: cleanQuery,
              engineId: chosenEngineId,
              title: tabTitle,
              url: searchUrl,
              frozen: false,
              isLoading: true,
              lastActiveAt: Date.now(),
              activeRamMb: computeTabRam('search', false),
              historyBack: [...(t.historyBack || []), snapshotOf(t)],
              historyForward: [],
            }
          : t
      )
    );

    recordHistory({
      title: tabTitle,
      url: searchUrl,
      kind: 'search',
      query: cleanQuery,
      engineId: chosenEngineId,
    });

    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(cleanQuery)}&engine=${encodeURIComponent(chosenEngineId)}&lang=${locale}`
      );
      if (!res.ok) throw new Error('Search request failed');
      const data = (await res.json()) as {
        results: SearchResultItem[];
        latencyMs: number;
      };
      setTabs((prev) =>
        prev.map((t) =>
          t.id === targetTabId
            ? { ...t, isLoading: false, results: data.results, searchLatencyMs: data.latencyMs }
            : t
        )
      );
    } catch {
      setTabs((prev) =>
        prev.map((t) =>
          t.id === targetTabId ? { ...t, isLoading: false, results: [], searchLatencyMs: 0 } : t
        )
      );
    }
  };

  const openBookmark = (bm: BookmarkItem) => {
    if (bm.kind === 'article' && bm.articleId) {
      openArticleInTab(bm.articleId, activeTab.id);
    } else if (bm.kind === 'webpage') {
      runSearchOrUrl(bm.url, bm.engineId, activeTab.id);
    } else {
      runSearchOrUrl(bm.query || bm.title, bm.engineId, activeTab.id);
    }
  };

  const renderTabViewport = (tab: BrowserTab, isPrimary: boolean) => {
    if (tab.frozen) {
      const savedMb = (computeTabRam(tab.kind, false) - 0.4).toFixed(1);
      return (
        <div className="flex flex-col items-center justify-center min-h-[460px] px-6 py-12 text-center bg-neutral-50/70 dark:bg-[#111317]">
          <div className="w-12 h-12 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1D24] flex items-center justify-center mb-4">
            <Snowflake className="w-5 h-5 text-[#0071E3] dark:text-[#0A84FF]" />
          </div>
          <h3 className="text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1.5">
            {isAr ? 'هذا التبويب مجمد لتوفير الرام' : 'Tab Hibernated to Save RAM'}
          </h3>
          <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] max-w-md mb-5 tabular-nums">
            {isAr
              ? `الاستهلاك الحالي: 0.4 MB فقط — تم تحرير ${savedMb} MB للنظام.`
              : `Current footprint: 0.4 MB — reclaimed ${savedMb} MB back to Linux kernel.`}
          </p>
          <button
            onClick={() => activateTab(tab.id)}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-[#0071E3] hover:bg-[#0064C9] text-white transition-colors whitespace-nowrap shrink-0"
          >
            {isAr ? 'استعادة التبويب فوراً' : 'Wake Tab Now'}
          </button>
        </div>
      );
    }

    if (tab.kind === 'newtab') {
      return (
        <div className="relative min-h-[470px] flex flex-col justify-between p-6 md:p-10 overflow-hidden">
          {!backdropFailed ? (
            <img
              src={BACKDROP_URL}
              alt={isAr ? 'خلفية متصفح كوارتز الزجاجية' : 'Quartz frosted architectural wallpaper'}
              referrerPolicy="no-referrer"
              onError={() => setBackdropFailed(true)}
              className="absolute inset-0 w-full h-full object-cover opacity-55 dark:opacity-25 pointer-events-none select-none"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-white/90 dark:from-[#121418]/85 dark:via-[#121418]/75 dark:to-[#0F1115]/95 pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto w-full pt-4">
            <div className="text-center mb-6">
              <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-2 tabular-nums">
                {isAr
                  ? `${totalBrowserRamMb} MB إجمالي الرام · ${enabledEngines.length} محركات نشطة · مساحة ${
                      workspace === 'personal' ? 'شخصي' : workspace === 'work' ? 'العمل' : 'البرمجة'
                    }`
                  : `${totalBrowserRamMb} MB Total RSS · ${enabledEngines.length} Engines · ${workspace} workspace`}
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                {isAr ? 'بداية يومك على لينكس بسرعة البرق' : 'Start browsing on Linux at full speed'}
              </h3>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runSearchOrUrl(omniboxValue, activeEngine.id, tab.id);
              }}
              className="mb-4"
            >
              <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/95 dark:bg-[#1C1F26]/95 border border-black/10 dark:border-white/12 shadow-sm">
                <Search className="w-4 h-4 text-[#6E6E73] dark:text-[#A1A1A6] mx-2 shrink-0" />
                <input
                  type="text"
                  value={omniboxValue}
                  onChange={(e) => setOmniboxValue(e.target.value)}
                  placeholder={
                    isAr
                      ? 'أدخل رابط موقع (مثل github.com) أو ابحث باستخدام !ddg !g !b !arch'
                      : 'Enter URL (e.g. github.com) or search with !ddg, !g, !b, !arch...'
                  }
                  className="w-full bg-transparent text-sm text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none py-2"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-[#0071E3] hover:bg-[#0064C9] text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {isAr ? 'انتقال / بحث' : 'Go'}
                </button>
              </div>
            </form>

            {/* Engine Segmented Selector */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
              {enabledEngines.slice(0, 6).map((eng) => {
                const isSelected = activeEngine.id === eng.id;
                return (
                  <button
                    key={eng.id}
                    type="button"
                    onClick={() => {
                      onSelectDefaultEngine(eng.id);
                      setTabs((prev) =>
                        prev.map((t) => (t.id === tab.id ? { ...t, engineId: eng.id } : t))
                      );
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                        : 'bg-white/75 dark:bg-white/5 text-[#424245] dark:text-[#D1D1D6] border border-black/8 dark:border-white/10 hover:bg-white dark:hover:bg-white/10'
                    }`}
                  >
                    {eng.name}
                  </button>
                );
              })}
            </div>

            {/* Favorites / Speed Dial */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {SPEED_DIAL_SHORTCUTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => runSearchOrUrl(item.query, item.engineId, tab.id)}
                  className="text-start p-3.5 rounded-2xl bg-white/85 dark:bg-[#1A1D24]/85 border border-black/8 dark:border-white/10 hover:border-[#0071E3]/50 transition-colors"
                >
                  <div className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] truncate mt-0.5">
                    {item.subtitle}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto w-full mt-8 pt-5 border-t border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
              {isAr ? 'مقالات داخلية خفيفة:' : 'Built-in Reader Docs:'}
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {READER_ARTICLES.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => openArticleInTab(art.id, tab.id)}
                  className="text-xs font-medium text-[#0071E3] dark:text-[#0A84FF] hover:underline whitespace-nowrap shrink-0"
                >
                  {isAr ? art.titleAr : art.titleEn}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (tab.kind === 'article') {
      const article =
        READER_ARTICLES.find((a) => a.id === tab.articleId) || READER_ARTICLES[0];
      const activeArticleRam = memoryConfig.adShield
        ? article.ramWithShieldMb
        : article.ramWithoutShieldMb;
      return (
        <div className="min-h-[470px] bg-white dark:bg-[#121418] px-6 py-8 md:px-12">
          <div className={`mx-auto ${readerMode ? 'max-w-2xl' : 'max-w-3xl'}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-black/8 dark:border-white/10 text-xs text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">
              <div className="flex items-center gap-2">
                <span>{article.domain}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {memoryConfig.adShield
                    ? isAr
                      ? `${article.blockedTrackers} متتبع محجوب`
                      : `${article.blockedTrackers} trackers blocked`
                    : isAr
                      ? 'الدرع متوقف'
                      : 'Shield off'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArticleRam} MB RAM</span>
              </div>
              <button
                type="button"
                onClick={() => setReaderMode((r) => !r)}
                className="text-[#0071E3] dark:text-[#0A84FF] font-medium hover:underline whitespace-nowrap shrink-0"
              >
                {readerMode
                  ? isAr
                    ? 'إلغاء وضع القراءة'
                    : 'Exit Reader Mode'
                  : isAr
                    ? 'تفعيل وضع القراءة الصافي'
                    : 'Enable Reader Mode'}
              </button>
            </div>

            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-3 text-balance">
              {isAr ? article.titleAr : article.titleEn}
            </h3>
            <p className="text-base text-[#424245] dark:text-[#D1D1D6] mb-6 leading-relaxed">
              {isAr ? article.summaryAr : article.summaryEn}
            </p>
            <div className="space-y-4 text-[15px] leading-7 text-[#1D1D1F]/90 dark:text-[#E5E5EA]">
              {(isAr ? article.bodyAr : article.bodyEn).map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (tab.kind === 'webpage') {
      return (
        <div className="min-h-[470px] bg-white dark:bg-[#121418] p-6 md:p-10">
          <div className="max-w-3xl mx-auto">
            <div className="p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-[#F5F5F7]/70 dark:bg-[#191C23] flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-1">
                  {isAr ? 'وجهة الويب المطلوبة' : 'Target Web Destination'}
                </div>
                <h3 className="text-xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {tab.title}
                </h3>
                <p dir="ltr" className="text-xs font-mono text-[#0071E3] dark:text-[#0A84FF] mt-1">
                  {tab.url}
                </p>
              </div>

              <a
                href={tab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-[#0071E3] hover:bg-[#0064C9] text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>{isAr ? 'فتح الموقع مباشرة' : 'Open Website Directly'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-4">
              {isAr
                ? 'ملخصات وروابط سريعة متعلقة بالموقع (بدون تحميل سكربتات ثقيلة):'
                : 'Lightweight context & related pages (zero heavy tracker scripts):'}
            </div>

            {tab.isLoading ? (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-20 rounded-xl bg-black/5 dark:bg-white/5 animate-pulse"
                  />
                ))}
              </div>
            ) : tab.results && tab.results.length > 0 ? (
              <div className="divide-y divide-black/6 dark:divide-white/8">
                {tab.results.map((item) => (
                  <article key={item.id} className="py-4 first:pt-0">
                    <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-1">
                      {item.source}
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-[#0071E3] dark:text-[#0A84FF] hover:underline inline-flex items-center gap-1.5"
                    >
                      <span>{item.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                    <p className="text-sm text-[#424245] dark:text-[#C7C7CC] mt-1">
                      {item.snippet}
                    </p>
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      );
    }

    // Search results viewport
    const currentEngine = engines.find((e) => e.id === tab.engineId) || activeEngine;
    const queryText = tab.query || '';
    const externalUrl =
      currentEngine.id === 'meta'
        ? `https://duckduckgo.com/?q=${encodeURIComponent(queryText)}`
        : currentEngine.urlTemplate.replace('{query}', encodeURIComponent(queryText));

    return (
      <div className="min-h-[470px] bg-white dark:bg-[#121418] p-6 md:p-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-black/8 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-1.5">
              {enabledEngines.slice(0, 7).map((eng) => (
                <button
                  key={eng.id}
                  type="button"
                  onClick={() => runSearchOrUrl(queryText, eng.id, tab.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    tab.engineId === eng.id
                      ? 'bg-[#0071E3] text-white'
                      : 'text-[#424245] dark:text-[#D1D1D6] hover:bg-black/5 dark:hover:bg-white/8'
                  }`}
                >
                  {eng.name}
                </button>
              ))}
            </div>

            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0071E3] dark:text-[#0A84FF] hover:underline whitespace-nowrap shrink-0"
            >
              <span>
                {isAr
                  ? `فتح في ${currentEngine.id === 'meta' ? 'DuckDuckGo' : currentEngine.name}`
                  : `Open on ${currentEngine.id === 'meta' ? 'DuckDuckGo' : currentEngine.name}`}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex items-center justify-between text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-5 tabular-nums">
            <span>
              {isAr
                ? `الاستعلام: "${queryText}" · المحرك: ${currentEngine.name}`
                : `Query: "${queryText}" · Engine: ${currentEngine.name}`}
            </span>
            {tab.searchLatencyMs ? (
              <span>
                {isAr ? `الاستجابة: ${tab.searchLatencyMs} ms` : `Latency: ${tab.searchLatencyMs} ms`}
              </span>
            ) : null}
          </div>

          {tab.isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="p-4 rounded-xl border border-black/6 dark:border-white/8 bg-neutral-50/70 dark:bg-white/[0.02]"
                >
                  <div className="h-3 w-24 bg-black/8 dark:bg-white/10 rounded mb-2" />
                  <div className="h-4 w-64 bg-black/10 dark:bg-white/15 rounded mb-2" />
                  <div className="h-3 w-full bg-black/6 dark:bg-white/8 rounded" />
                </div>
              ))}
            </div>
          ) : tab.results && tab.results.length > 0 ? (
            <div className="divide-y divide-black/6 dark:divide-white/8">
              {tab.results.map((item) => (
                <article key={item.id} className="py-4 first:pt-0">
                  <div className="flex items-center gap-2 text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-1">
                    <span className="font-medium text-[#1D1D1F] dark:text-[#E5E5EA]">
                      {item.source}
                    </span>
                    {item.meta ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.meta}</span>
                      </>
                    ) : null}
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-[#0071E3] dark:text-[#0A84FF] hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>{item.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                  <p className="text-sm text-[#424245] dark:text-[#C7C7CC] mt-1 leading-relaxed">
                    {item.snippet}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="p-6 rounded-xl border border-black/8 dark:border-white/10 bg-neutral-50 dark:bg-white/[0.03] text-center">
              <p className="text-sm text-[#424245] dark:text-[#C7C7CC] mb-4">
                {isAr
                  ? 'افتح هذا البحث مباشرة في أي محرك مفضل لديك:'
                  : 'Open this query directly in any enabled engine:'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {enabledEngines
                  .filter((e) => e.id !== 'meta')
                  .slice(0, 6)
                  .map((eng) => (
                    <a
                      key={eng.id}
                      href={eng.urlTemplate.replace('{query}', encodeURIComponent(queryText))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#1C1F26] border border-black/10 dark:border-white/12 hover:border-[#0071E3] text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap shrink-0"
                    >
                      <span>{eng.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
              </div>
            </div>
          )}

          {isPrimary && (
            <div className="mt-8 pt-4 border-t border-black/8 dark:border-white/10 flex flex-wrap items-center gap-3 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
              <span>{isAr ? 'تشغيل خارجي مباشر:' : 'Launch externally:'}</span>
              {enabledEngines
                .filter((e) => e.id !== 'meta')
                .slice(0, 5)
                .map((eng) => (
                  <a
                    key={eng.id}
                    href={eng.urlTemplate.replace('{query}', encodeURIComponent(queryText))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D1D1F] dark:text-[#E5E5EA] hover:text-[#0071E3] dark:hover:text-[#0A84FF] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                  >
                    {eng.name} ({eng.bang})
                  </a>
                ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`mx-auto transition-all duration-200 ${
        expandedWindow ? 'max-w-[1440px]' : 'max-w-[1220px]'
      }`}
    >
      {/* Clean Workspace Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-3 px-1">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">
          <span>
            {isAr ? `الرام الفعلي: ${totalBrowserRamMb} MB` : `Live RSS: ${totalBrowserRamMb} MB`}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {isAr
              ? `${tabs.length} تبويبات (${frozenCount} مجمد)`
              : `${tabs.length} tabs (${frozenCount} frozen)`}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {isAr
              ? `${bookmarks.length} إشارة محفوظة`
              : `${bookmarks.length} bookmarks`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Workspaces Switcher */}
          <div className="inline-flex p-0.5 rounded-xl bg-black/[0.05] dark:bg-white/[0.06]">
            {(
              [
                { id: 'personal', labelAr: 'شخصي', labelEn: 'Personal' },
                { id: 'work', labelAr: 'عمل', labelEn: 'Work' },
                { id: 'dev', labelAr: 'برمجة', labelEn: 'Dev' },
              ] as const
            ).map((ws) => (
              <button
                key={ws.id}
                type="button"
                onClick={() => switchWorkspace(ws.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  workspace === ws.id
                    ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-white shadow-xs'
                    : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                }`}
              >
                {isAr ? ws.labelAr : ws.labelEn}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={freezeIdleTabs}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-[#1A1D24] border border-black/10 dark:border-white/12 text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0071E3] transition-colors whitespace-nowrap shrink-0"
          >
            <Snowflake className="w-3.5 h-3.5 text-[#0071E3] dark:text-[#0A84FF]" />
            <span>{isAr ? 'تجميد الخاملة' : 'Freeze Idle'}</span>
          </button>

          <button
            type="button"
            onClick={() => setVerticalSidebar((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-[#1A1D24] border border-black/10 dark:border-white/12 text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0071E3] transition-colors whitespace-nowrap shrink-0"
          >
            <PanelLeft className="w-3.5 h-3.5" />
            <span>{verticalSidebar ? (isAr ? 'تبويبات علوية' : 'Top Tabs') : isAr ? 'تبويبات جانبية' : 'Sidebar'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-[#1A1D24] border border-black/10 dark:border-white/12 text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0071E3] transition-colors whitespace-nowrap shrink-0"
          >
            {darkMode ? (isAr ? 'نهاري' : 'Light') : isAr ? 'ليلي' : 'Dark'}
          </button>
        </div>
      </div>

      {/* Modern Apple-Style Daily-Driver Browser Frame */}
      <div className="rounded-[22px] overflow-hidden border border-black/12 dark:border-white/12 bg-white/90 dark:bg-[#16181D]/95 backdrop-blur-2xl shadow-xl">
        {/* Modern Floating Tab Bar on Top (Safari 18 / Arc style) */}
        {!compactChrome && !verticalSidebar ? (
          <div className="px-3.5 pt-2.5 pb-1.5 bg-[#ECECEF]/90 dark:bg-[#101216]/95 border-b border-black/8 dark:border-white/8 flex items-center gap-2">
            {/* macOS Window Controls */}
            <div dir="ltr" className="flex items-center gap-1.5 px-1.5 shrink-0">
              <button
                type="button"
                aria-label={isAr ? 'إغلاق التبويب' : 'Close tab'}
                onClick={() => closeTab(activeTab.id)}
                className="w-3 h-3 rounded-full bg-[#FF5F57] hover:brightness-90 transition-all"
              />
              <button
                type="button"
                aria-label={isAr ? 'تصغير الشريط' : 'Compact toolbar'}
                onClick={() => setCompactChrome((c) => !c)}
                className="w-3 h-3 rounded-full bg-[#FEBC2E] hover:brightness-90 transition-all"
              />
              <button
                type="button"
                aria-label={isAr ? 'توسيع العرض' : 'Expand width'}
                onClick={() => setExpandedWindow((e) => !e)}
                className="w-3 h-3 rounded-full bg-[#28C840] hover:brightness-90 transition-all"
              />
            </div>

            {/* Sleek Modern Floating Tabs */}
            <div className="flex-1 flex items-center gap-1.5 overflow-x-auto py-0.5">
              {workspaceTabs.map((tab) => {
                const isActive = tab.id === activeTab.id;
                const liveRam = tab.frozen ? 0.4 : computeTabRam(tab.kind, false);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => activateTab(tab.id)}
                    className={`group flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs transition-all duration-150 max-w-[240px] shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-sm border border-black/8 dark:border-white/12'
                        : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/[0.05] dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    {tab.frozen ? (
                      <Snowflake className="w-3 h-3 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                    ) : tab.pinned ? (
                      <Pin className="w-3 h-3 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
                    ) : (
                      <Globe className="w-3 h-3 opacity-60 shrink-0" />
                    )}
                    <span className="truncate font-medium">{tab.title}</span>
                    <span className="font-mono text-[10px] opacity-65 tabular-nums shrink-0">
                      {liveRam}M
                    </span>
                    <span
                      role="button"
                      tabIndex={-1}
                      onClick={(e) => closeTab(tab.id, e)}
                      className="opacity-45 group-hover:opacity-100 p-0.5 rounded-md hover:bg-black/10 dark:hover:bg-white/10"
                      aria-label="Close tab"
                    >
                      <X className="w-3 h-3" />
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => createNewTab(workspace)}
                className="p-1.5 rounded-xl text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/10 shrink-0"
                aria-label="New tab"
                title={isAr ? 'تبويب جديد' : 'New tab'}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>

              {closedTabs.length > 0 ? (
                <button
                  type="button"
                  onClick={reopenClosedTab}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#0071E3] whitespace-nowrap shrink-0"
                  title={isAr ? 'استعادة آخر تبويب مغلق' : 'Reopen closed tab'}
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isAr ? 'استعادة' : 'Reopen'}</span>
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* Modern Floating Unified Omnibox Toolbar */}
        <div
          dir="ltr"
          className="px-4 py-2.5 bg-white/80 dark:bg-[#1A1D24]/90 border-b border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-1.5 text-[#6E6E73] dark:text-[#A1A1A6] shrink-0">
            {(compactChrome || verticalSidebar) && (
              <div className="flex items-center gap-1.5 mr-2">
                <button
                  type="button"
                  onClick={() => closeTab(activeTab.id)}
                  className="w-3 h-3 rounded-full bg-[#FF5F57]"
                  aria-label="Close tab"
                />
                <button
                  type="button"
                  onClick={() => setCompactChrome((c) => !c)}
                  className="w-3 h-3 rounded-full bg-[#FEBC2E]"
                  aria-label="Toggle chrome"
                />
                <button
                  type="button"
                  onClick={() => setExpandedWindow((e) => !e)}
                  className="w-3 h-3 rounded-full bg-[#28C840]"
                  aria-label="Expand"
                />
              </div>
            )}

            <button
              type="button"
              disabled={!activeTab.historyBack || activeTab.historyBack.length === 0}
              onClick={goBack}
              aria-label="Back"
              className="p-1.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!activeTab.historyForward || activeTab.historyForward.length === 0}
              onClick={goForward}
              aria-label="Forward"
              className="p-1.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (activeTab.kind === 'search' && activeTab.query) {
                  runSearchOrUrl(activeTab.query, activeTab.engineId, activeTab.id);
                } else if (activeTab.kind === 'webpage') {
                  runSearchOrUrl(activeTab.url, activeTab.engineId, activeTab.id);
                }
              }}
              aria-label="Reload"
              className="p-1.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Floating Capsule Omnibox */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runSearchOrUrl(omniboxValue, activeEngine.id, activeTab.id);
            }}
            className="flex-1 min-w-[240px] max-w-2xl relative"
          >
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-[#F2F2F5] dark:bg-[#111318] border border-black/8 dark:border-white/10 focus-within:border-[#0071E3] focus-within:bg-white dark:focus-within:bg-[#0D0F13] shadow-2xs transition-colors">
              <button
                type="button"
                onClick={() => setEngineDropdownOpen((o) => !o)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white dark:bg-[#1F232B] text-[11px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] border border-black/8 dark:border-white/10 whitespace-nowrap shrink-0"
              >
                <Globe className="w-3 h-3 text-[#0071E3] dark:text-[#0A84FF]" />
                <span>{activeEngine.name}</span>
              </button>

              <input
                ref={omniboxRef}
                dir="auto"
                type="text"
                value={omniboxValue}
                onChange={(e) => setOmniboxValue(e.target.value)}
                placeholder={
                  isAr
                    ? 'اكتب رابط موقع أو ابحث (!ddg !g !b !arch)'
                    : 'Enter URL or search (!ddg, !g, !b, !arch)'
                }
                className="w-full bg-transparent text-xs text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none px-1.5"
              />

              {detectedBangEngine ? (
                <span className="text-[11px] font-mono text-[#0071E3] dark:text-[#0A84FF] whitespace-nowrap shrink-0">
                  {detectedBangEngine.bang}
                </span>
              ) : null}

              {activeTab.kind !== 'newtab' ? (
                <button
                  type="button"
                  onClick={toggleBookmarkCurrent}
                  title={isAr ? 'حفظ في الإشارات المرجعية' : 'Bookmark this page'}
                  className={`p-1 rounded-lg transition-colors ${
                    isCurrentBookmarked
                      ? 'text-[#F59E0B]'
                      : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F]'
                  }`}
                >
                  <Star
                    className="w-3.5 h-3.5"
                    fill={isCurrentBookmarked ? 'currentColor' : 'none'}
                  />
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-mono text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white whitespace-nowrap shrink-0"
                title="Command Palette (Ctrl+K)"
              >
                <Command className="w-3 h-3" />
                <span>K</span>
              </button>
            </div>

            {engineDropdownOpen ? (
              <div className="absolute left-0 top-full mt-1.5 w-64 rounded-2xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#1C1F26] shadow-2xl p-1.5 z-30">
                {enabledEngines.map((eng) => (
                  <button
                    key={eng.id}
                    type="button"
                    onClick={() => {
                      onSelectDefaultEngine(eng.id);
                      setTabs((prev) =>
                        prev.map((t) =>
                          t.id === activeTab.id ? { ...t, engineId: eng.id } : t
                        )
                      );
                      setEngineDropdownOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs text-left hover:bg-black/5 dark:hover:bg-white/8 text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    <span className="font-medium">{eng.name}</span>
                    <span className="font-mono text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">
                      {eng.bang}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </form>

          {/* Daily-Driver Action Cluster */}
          <div className="flex items-center gap-1 shrink-0 relative">
            <button
              type="button"
              onClick={() => onToggleExtension('rocketZeroJs')}
              title={isAr ? 'الوضع الصاروخي (Zero-JS · 1.8MB)' : 'Rocket Zero-JS Mode (1.8 MB/tab)'}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-xl text-[11px] font-medium transition-colors ${
                memoryConfig.extensions.rocketZeroJs
                  ? 'bg-[#30D158]/15 text-[#30D158]'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{isAr ? 'صاروخي' : 'Rocket'}</span>
            </button>

            <button
              type="button"
              onClick={() => setExtensionsOpen((o) => !o)}
              title={isAr ? 'الإضافات المدمجة الخفيفة' : 'Built-in Micro-Extensions'}
              className={`p-1.5 rounded-xl transition-colors ${
                extensionsOpen
                  ? 'text-[#0071E3] dark:text-[#0A84FF] bg-[#0071E3]/10'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              <Puzzle className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleShield}
              title={isAr ? 'درع حظر الإعلانات والسكربتات' : 'Zero-Bloat Tracker Shield'}
              className={`p-1.5 rounded-xl transition-colors ${
                memoryConfig.adShield
                  ? 'text-[#0071E3] dark:text-[#0A84FF] bg-[#0071E3]/10'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              {memoryConfig.adShield ? (
                <ShieldCheck className="w-4 h-4" />
              ) : (
                <Shield className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowBookmarksBar((b) => !b)}
              title={isAr ? 'شريط الإشارات المرجعية (Ctrl+B)' : 'Bookmarks Bar (Ctrl+B)'}
              className={`p-1.5 rounded-xl transition-colors ${
                showBookmarksBar
                  ? 'text-[#0071E3] dark:text-[#0A84FF] bg-[#0071E3]/10'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              <Bookmark className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowHistoryDrawer((h) => !h)}
              title={isAr ? 'السجل والتبويبات المغلقة (Ctrl+H)' : 'History & Closed Tabs (Ctrl+H)'}
              className={`p-1.5 rounded-xl transition-colors ${
                showHistoryDrawer
                  ? 'text-[#0071E3] dark:text-[#0A84FF] bg-[#0071E3]/10'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              <Clock className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setReaderMode((r) => !r)}
              title={isAr ? 'وضع القراءة الصافي' : 'Reader Mode'}
              className={`p-1.5 rounded-xl transition-colors ${
                readerMode
                  ? 'text-[#0071E3] dark:text-[#0A84FF] bg-[#0071E3]/10'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              <BookOpen className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setSplitView((s) => !s)}
              title={isAr ? 'عرض مقسم' : 'Split View'}
              className={`p-1.5 rounded-xl transition-colors ${
                splitView
                  ? 'text-[#0071E3] dark:text-[#0A84FF] bg-[#0071E3]/10'
                  : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              <Columns2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => createNewTab(workspace)}
              title={isAr ? 'تبويب جديد' : 'New Tab'}
              className="p-1.5 rounded-xl text-[#6E6E73] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>

            {extensionsOpen ? (
              <div
                dir={isAr ? 'rtl' : 'ltr'}
                className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#181B22] shadow-2xl p-3 z-40 space-y-2"
              >
                <div className="flex items-center justify-between pb-2 border-b border-black/8 dark:border-white/8">
                  <span className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {isAr ? 'إضافات أصلية (0 MB رام إضافي)' : 'Native Micro-Extensions (0 MB bloat)'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setExtensionsOpen(false)}
                    className="text-[#6E6E73] hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {(
                  [
                    {
                      key: 'cookieKiller' as const,
                      titleAr: 'قاتل نوافذ الكوكيز',
                      titleEn: 'Cookie Banner Killer',
                      descAr: 'يخفي إشعارات الموافقة المزعجة تلقائياً.',
                      descEn: 'Auto-hides annoying consent popups.',
                    },
                    {
                      key: 'forceDarkWeb' as const,
                      titleAr: 'وضع ليلي إجباري للمواقع',
                      titleEn: 'Force Dark Websites',
                      descAr: 'يحوّل المواقع الساطعة إلى خلفية داكنة.',
                      descEn: 'Applies adaptive dark styling globally.',
                    },
                    {
                      key: 'rocketZeroJs' as const,
                      titleAr: 'الوضع الصاروخي (Zero-JS)',
                      titleEn: 'Rocket Zero-JS Mode',
                      descAr: 'يعطل السكربتات الثقيلة لتصبح الصفحة 1.8 MB.',
                      descEn: 'Disables heavy JS to hold tabs at 1.8 MB.',
                    },
                  ] as const
                ).map((ext) => {
                  const active = memoryConfig.extensions[ext.key];
                  return (
                    <button
                      key={ext.key}
                      type="button"
                      onClick={() => onToggleExtension(ext.key)}
                      className={`w-full text-start p-2.5 rounded-xl border transition-colors ${
                        active
                          ? 'border-[#0A84FF]/45 bg-[#0A84FF]/[0.08]'
                          : 'border-black/8 dark:border-white/8 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {isAr ? ext.titleAr : ext.titleEn}
                        </span>
                        <span
                          className={`text-[10px] font-medium ${
                            active ? 'text-[#30D158]' : 'text-[#86868B]'
                          }`}
                        >
                          {active ? (isAr ? 'مفعل' : 'ON') : isAr ? 'معطل' : 'OFF'}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                        {isAr ? ext.descAr : ext.descEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>

        {/* Modern Bookmarks Bar */}
        {!compactChrome && showBookmarksBar ? (
          <div className="px-4 py-1.5 bg-white/65 dark:bg-[#16181D]/80 border-b border-black/6 dark:border-white/8 flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] font-medium text-[#86868B] whitespace-nowrap shrink-0">
              {isAr ? 'المفضلة:' : 'Favorites:'}
            </span>
            {bookmarks.map((bm) => (
              <div
                key={bm.id}
                className="group inline-flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-black/[0.05] dark:hover:bg-white/[0.07] transition-colors shrink-0"
              >
                <button
                  type="button"
                  onClick={() => openBookmark(bm)}
                  className="text-xs font-medium text-[#1D1D1F] dark:text-[#E5E5EA] whitespace-nowrap"
                >
                  {bm.title}
                </button>
                <button
                  type="button"
                  onClick={() => setBookmarks((prev) => prev.filter((item) => item.id !== bm.id))}
                  aria-label="Remove bookmark"
                  className="opacity-0 group-hover:opacity-70 hover:!opacity-100 text-[#6E6E73]"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        ) : null}

        {/* Main Browser Body */}
        <div className="flex flex-col md:flex-row relative">
          {!compactChrome && verticalSidebar ? (
            <aside className="w-full md:w-64 border-b md:border-b-0 md:border-e border-black/8 dark:border-white/10 bg-[#F5F5F7]/90 dark:bg-[#14161A] p-3 flex flex-col justify-between gap-3 shrink-0">
              <div className="space-y-1">
                <div className="flex items-center justify-between px-2 py-1 text-[11px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
                  <span>{isAr ? 'التبويبات المفتوحة' : 'Open Tabs'}</span>
                  <button
                    type="button"
                    onClick={() => createNewTab(workspace)}
                    className="hover:text-[#0071E3]"
                    aria-label="New tab"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                {workspaceTabs.map((tab) => {
                  const isActive = tab.id === activeTab.id;
                  const liveRam = tab.frozen ? 0.4 : computeTabRam(tab.kind, false);
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => activateTab(tab.id)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs transition-colors ${
                        isActive
                          ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-[#F5F5F7] border border-black/8 dark:border-white/10 shadow-2xs'
                          : 'text-[#424245] dark:text-[#A1A1A6] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <span className="truncate font-medium">{tab.title}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="font-mono text-[10px] opacity-75 tabular-nums">
                          {liveRam}M
                        </span>
                        <span
                          role="button"
                          tabIndex={-1}
                          onClick={(e) => togglePinTab(tab.id, e)}
                          className="opacity-50 hover:opacity-100"
                          title={isAr ? 'تثبيت' : 'Pin'}
                        >
                          <Pin className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-black/8 dark:border-white/8 px-2 text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">
                {isAr ? `إجمالي الرام: ${totalBrowserRamMb} MB` : `Total RSS: ${totalBrowserRamMb} MB`}
              </div>
            </aside>
          ) : null}

          <div
            className={`flex-1 grid ${
              splitView && secondaryTab
                ? 'grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-black/8 dark:divide-white/10'
                : 'grid-cols-1'
            }`}
          >
            <div className="min-w-0">{renderTabViewport(activeTab, true)}</div>
            {splitView && secondaryTab ? (
              <div className="min-w-0">
                <div className="px-4 py-1.5 bg-[#F5F5F7] dark:bg-[#191C22] border-b border-black/8 dark:border-white/10 flex items-center justify-between text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                  <span className="truncate font-medium">
                    {isAr ? `عرض مقسم: ${secondaryTab.title}` : `Split: ${secondaryTab.title}`}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={secondaryTab.id}
                      onChange={(e) => setSecondaryTabId(e.target.value)}
                      className="bg-transparent text-xs text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none"
                    >
                      {tabs
                        .filter((t) => t.id !== activeTab.id)
                        .map((t) => (
                          <option key={t.id} value={t.id} className="dark:bg-[#191C22]">
                            {t.title}
                          </option>
                        ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setSplitView(false)}
                      className="hover:text-[#1D1D1F] dark:hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                {renderTabViewport(secondaryTab, false)}
              </div>
            ) : null}
          </div>

          {/* History & Closed Tabs Side Panel */}
          {showHistoryDrawer ? (
            <aside className="w-full md:w-72 border-t md:border-t-0 md:border-s border-black/8 dark:border-white/10 bg-white/95 dark:bg-[#181B22] p-4 flex flex-col gap-4 shrink-0">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {isAr ? 'سجل التصفح اليومي' : 'Browsing History'}
                </h4>
                <div className="flex items-center gap-2">
                  {historyEntries.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setHistoryEntries([])}
                      className="text-[#6E6E73] hover:text-red-500"
                      title={isAr ? 'مسح السجل' : 'Clear history'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setShowHistoryDrawer(false)}
                    className="text-[#6E6E73] hover:text-[#1D1D1F] dark:hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {closedTabs.length > 0 ? (
                <div>
                  <div className="text-[11px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-1.5">
                    {isAr ? 'تبويبات مغلقة مؤخراً' : 'Recently Closed'}
                  </div>
                  <button
                    type="button"
                    onClick={reopenClosedTab}
                    className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl bg-[#F5F5F7] dark:bg-white/5 text-xs text-[#0071E3] dark:text-[#0A84FF] hover:bg-black/5"
                  >
                    <span className="truncate">{closedTabs[0].title}</span>
                    <RotateCcw className="w-3 h-3 shrink-0" />
                  </button>
                </div>
              ) : null}

              <div className="space-y-1 max-h-80 overflow-y-auto">
                {historyEntries.length === 0 ? (
                  <p className="text-xs text-[#86868B] py-4 text-center">
                    {isAr
                      ? 'ابحث أو افتح أي صفحة ليظهر السجل هنا.'
                      : 'Search or visit pages to populate history.'}
                  </p>
                ) : (
                  historyEntries.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (item.kind === 'article' && item.articleId) {
                          openArticleInTab(item.articleId, activeTab.id);
                        } else {
                          runSearchOrUrl(item.query || item.url, item.engineId, activeTab.id);
                        }
                      }}
                      className="w-full text-start px-2.5 py-2 rounded-xl hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors"
                    >
                      <div className="text-xs font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                        {item.title}
                      </div>
                      <div dir="ltr" className="text-[10px] font-mono text-[#6E6E73] dark:text-[#A1A1A6] truncate">
                        {item.url}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </aside>
          ) : null}
        </div>
      </div>

      {/* Apple Spotlight Command Palette */}
      {commandOpen ? (
        <div
          className="fixed inset-0 z-50 bg-black/35 backdrop-blur-xs flex items-start justify-center pt-24 px-4"
          onClick={() => setCommandOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-black/10 dark:border-white/12 bg-white/95 dark:bg-[#1C1F26]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-black/8 dark:border-white/10">
              <Layers className="w-4 h-4 text-[#0071E3] dark:text-[#0A84FF] shrink-0" />
              <input
                autoFocus
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && commandInput.trim()) {
                    runSearchOrUrl(commandInput, activeEngine.id, activeTab.id);
                    setCommandInput('');
                    setCommandOpen(false);
                  }
                }}
                placeholder={
                  isAr
                    ? 'اكتب رابطاً أو بحثاً أو اختر إجراءً...'
                    : 'Type a URL, search, or run an action...'
                }
                className="w-full bg-transparent text-sm text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F]"
              >
                ESC
              </button>
            </div>
            <div className="p-2 max-h-72 overflow-y-auto space-y-1">
              <button
                type="button"
                onClick={() => {
                  createNewTab(workspace);
                  setCommandOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/8"
              >
                <span>{isAr ? 'فتح تبويب جديد' : 'Open New Tab'}</span>
                <Plus className="w-3.5 h-3.5 opacity-60" />
              </button>
              <button
                type="button"
                onClick={() => {
                  freezeIdleTabs();
                  setCommandOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/8"
              >
                <span>{isAr ? 'تجميد كل التبويبات الخاملة' : 'Hibernate All Idle Tabs'}</span>
                <Snowflake className="w-3.5 h-3.5 text-[#0071E3]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowBookmarksBar((b) => !b);
                  setCommandOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/8"
              >
                <span>{isAr ? 'إظهار / إخفاء شريط المفضلة' : 'Toggle Bookmarks Bar'}</span>
                <Bookmark className="w-3.5 h-3.5 opacity-60" />
              </button>
              {enabledEngines.slice(0, 4).map((eng) => (
                <button
                  key={eng.id}
                  type="button"
                  onClick={() => {
                    onSelectDefaultEngine(eng.id);
                    if (commandInput.trim()) {
                      runSearchOrUrl(commandInput, eng.id, activeTab.id);
                      setCommandInput('');
                    }
                    setCommandOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/8"
                >
                  <span>
                    {commandInput.trim()
                      ? `${isAr ? 'بحث في' : 'Search'} ${eng.name}: "${commandInput}"`
                      : `${isAr ? 'تعيين المحرك الافتراضي:' : 'Set Default Engine:'} ${eng.name}`}
                  </span>
                  <span className="font-mono text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">
                    {eng.bang}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
