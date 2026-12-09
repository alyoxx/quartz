import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { INITIAL_ENGINES } from './data/engines';
import { QuartzBrowserWorkspace } from './components/QuartzBrowserWorkspace';
import { CompetitorRoastSection } from './components/CompetitorRoastSection';
import { SearchEnginesSection } from './components/SearchEnginesSection';
import { RamArchitectureSection } from './components/RamArchitectureSection';
import { LinuxBuilderSection } from './components/LinuxBuilderSection';
import { EngineId, Locale, MemoryConfig, SearchEngine } from './types/browser';
import { calculateProjectedRam } from './utils/linuxCodeGenerator';

const STORAGE_KEY = 'quartz_browser_prefs_v4';

const DEFAULT_MEMORY_CONFIG: MemoryConfig = {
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
};

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.locale === 'en' || parsed.locale === 'ar') return parsed.locale;
      }
    } catch {
      // ignore storage errors
    }
    return 'ar';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.darkMode === 'boolean') return parsed.darkMode;
      }
    } catch {
      // ignore
    }
    return true;
  });

  const [engines, setEngines] = useState<SearchEngine[]>(INITIAL_ENGINES);
  const [defaultEngineId, setDefaultEngineId] = useState<EngineId>('meta');
  const [memoryConfig, setMemoryConfig] = useState<MemoryConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.memoryConfig) {
          return {
            ...DEFAULT_MEMORY_CONFIG,
            ...parsed.memoryConfig,
            extensions: {
              ...DEFAULT_MEMORY_CONFIG.extensions,
              ...(parsed.memoryConfig.extensions || {}),
            },
          };
        }
      }
    } catch {
      // ignore
    }
    return DEFAULT_MEMORY_CONFIG;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === 'ar' ? 'rtl' : 'ltr';
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ locale, darkMode, memoryConfig })
      );
    } catch {
      // ignore
    }
  }, [locale, darkMode, memoryConfig]);

  const isAr = locale === 'ar';
  const projected = calculateProjectedRam(memoryConfig, 10);

  const handleToggleEngine = (id: EngineId) => {
    setEngines((prev) => {
      const enabledCount = prev.filter((e) => e.enabled).length;
      return prev.map((e) => {
        if (e.id !== id) return e;
        if (e.enabled && enabledCount <= 1) return e;
        return { ...e, enabled: !e.enabled };
      });
    });
  };

  const handleSelectDefaultEngine = (id: EngineId) => {
    setEngines((prev) =>
      prev.map((e) => (e.id === id ? { ...e, enabled: true } : e))
    );
    setDefaultEngineId(id);
  };

  const scrollToBuild = () => {
    document.getElementById('linux-build')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#060709] dark:text-[#F5F5F7] transition-colors duration-200">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#F5F5F7]/85 dark:bg-[#060709]/85 backdrop-blur-xl border-b border-black/8 dark:border-white/8">
        <div className="max-w-[1220px] mx-auto px-6 h-14 flex items-center justify-between gap-8">
          <a
            href="#workspace"
            className="text-lg font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap shrink-0"
          >
            Quartz
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#424245] dark:text-[#A1A1A6]">
            <a
              href="#workspace"
              className="hover:text-[#1D1D1F] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'المتصفح' : 'Browser'}
            </a>
            <a
              href="#versus"
              className="hover:text-[#1D1D1F] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'ضد المنافسين' : 'Vs. Chrome'}
            </a>
            <a
              href="#engines"
              className="hover:text-[#1D1D1F] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'محركات البحث' : 'Engines'}
            </a>
            <a
              href="#memory"
              className="hover:text-[#1D1D1F] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'إدارة الرام' : 'Memory'}
            </a>
            <a
              href="#linux-build"
              className="hover:text-[#1D1D1F] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'التثبيت التلقائي' : 'Install'}
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToBuild}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#0A84FF] hover:bg-[#0071E3] text-white transition-colors whitespace-nowrap shrink-0"
          >
            {isAr ? 'تثبيت على لينكس' : 'Install on Linux'}
          </button>
        </div>
      </header>

      <main>
        {/* Obsidian Keynote Hero + Interactive Apple-Style Daily-Driver Browser */}
        <section id="workspace" className="pt-10 pb-16 md:pt-12 md:pb-20 px-6">
          <div className="max-w-[1220px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
            >
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-3 tabular-nums">
                  <span>{isAr ? 'لينكس · Wayland + WebKitGTK 6.0' : 'Linux · Wayland + WebKitGTK 6.0'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0A84FF] font-medium">
                    {isAr
                      ? `رام الخمول ${projected.idleMb} MB مقابل 340 MB في Chrome`
                      : `Idle ${projected.idleMb} MB vs Chrome 340 MB`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isAr ? 'تثبيت بأمر واحد لكل التوزيعات' : '1-command auto distro install'}
                  </span>
                </div>

                <h1 className="text-[clamp(2.1rem,4vw,3.45rem)] font-bold leading-[1.1] tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] text-balance">
                  {isAr
                    ? 'وداعاً لوحش الرام. أهلاً بمتصفح لينكس الصاروخي بروح أبل.'
                    : 'Goodbye RAM bloat. Meet the razor-fast Linux browser crafted like Apple.'}
                </h1>

                <p className="mt-3 text-base text-[#424245] dark:text-[#A1A1A6] max-w-2xl leading-relaxed">
                  {isAr
                    ? 'تصفح يومي بتبويبات عائمة حديثة ومساحات عمل ومحركات بحث متعددة — مع استهلاك رام أقل بـ 25 مرة من Chrome وFirefox، ومثبت يتعرّف على توزيعتك ويضيفه لقائمة التطبيقات.'
                    : 'Modern floating tabs, workspaces, and multi-engine search — using 25x less memory than Chrome and Firefox, with an installer that auto-detects your distro.'}
                </p>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/[0.05] dark:bg-white/[0.06] self-start shrink-0">
                <button
                  type="button"
                  onClick={() => setLocale('ar')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    locale === 'ar'
                      ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-white shadow-xs'
                      : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                  }`}
                >
                  العربية
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    locale === 'en'
                      ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-white shadow-xs'
                      : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                  }`}
                >
                  English
                </button>
              </div>
            </motion.div>

            {/* Quick Animated Competitor Callout Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7 tabular-nums"
            >
              <div className="p-4 rounded-2xl border border-[#0A84FF]/35 bg-white dark:bg-[#0F1218] flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#0A84FF] font-medium">Quartz (10 Tabs)</div>
                  <div className="text-xl font-bold font-mono text-[#1D1D1F] dark:text-white mt-0.5">
                    {projected.tenTabsMb} MB
                  </div>
                </div>
                <span className="text-xs font-medium text-[#30D158]">
                  {isAr ? 'أقل بـ 96%' : '-96% RAM'}
                </span>
              </div>

              <div className="p-4 rounded-2xl border border-black/8 dark:border-white/8 bg-white/70 dark:bg-[#101217] flex items-center justify-between opacity-85">
                <div>
                  <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">Firefox (10 Tabs)</div>
                  <div className="text-xl font-bold font-mono text-[#FF9F0A] mt-0.5">890.0 MB</div>
                </div>
                <span className="text-xs text-[#6E6E73] dark:text-[#8E8E93]">
                  {isAr ? 'أثقل بـ 19x' : '19x heavier'}
                </span>
              </div>

              <div className="p-4 rounded-2xl border border-black/8 dark:border-white/8 bg-white/70 dark:bg-[#101217] flex items-center justify-between opacity-85">
                <div>
                  <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">Chrome (10 Tabs)</div>
                  <div className="text-xl font-bold font-mono text-[#FF453A] mt-0.5">1,420.0 MB</div>
                </div>
                <span className="text-xs text-[#FF453A]">
                  {isAr ? 'أثقل بـ 30x' : '30x heavier'}
                </span>
              </div>
            </motion.div>

            <QuartzBrowserWorkspace
              locale={locale}
              engines={engines}
              defaultEngineId={defaultEngineId}
              onSelectDefaultEngine={handleSelectDefaultEngine}
              memoryConfig={memoryConfig}
              onToggleShield={() =>
                setMemoryConfig((prev) => ({ ...prev, adShield: !prev.adShield }))
              }
              onToggleExtension={(key) =>
                setMemoryConfig((prev) => ({
                  ...prev,
                  extensions: {
                    ...prev.extensions,
                    [key]: !prev.extensions[key],
                  },
                }))
              }
              darkMode={darkMode}
              onToggleTheme={() => setDarkMode((d) => !d)}
            />
          </div>
        </section>

        <CompetitorRoastSection locale={locale} />

        <SearchEnginesSection
          locale={locale}
          engines={engines}
          defaultEngineId={defaultEngineId}
          onToggleEngine={handleToggleEngine}
          onSelectDefaultEngine={handleSelectDefaultEngine}
        />

        <RamArchitectureSection
          locale={locale}
          config={memoryConfig}
          onChangeConfig={setMemoryConfig}
        />

        <LinuxBuilderSection
          locale={locale}
          engines={engines}
          defaultEngineId={defaultEngineId}
          memoryConfig={memoryConfig}
          onChangeMemoryConfig={setMemoryConfig}
          darkMode={darkMode}
        />
      </main>

      <footer className="border-t border-black/8 dark:border-white/8 py-10 px-6">
        <div className="max-w-[1220px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Quartz</span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr
                ? 'متصفح لينكس Wayland وX11 بترخيص مفتوح المصدر'
                : 'Engineered for Linux Wayland & X11'}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#workspace" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'المتصفح' : 'Browser'}
            </a>
            <a href="#versus" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'ضد المنافسين' : 'Vs. Chrome'}
            </a>
            <a href="#engines" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'المحركات' : 'Engines'}
            </a>
            <a href="#linux-build" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'التثبيت' : 'Install'}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
