import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Columns2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Moon,
  Puzzle,
  ShieldCheck,
  Sun,
  Terminal,
} from 'lucide-react';
import { INITIAL_ENGINES } from './data/engines';
import { CleanBrowserShowcase } from './components/CleanBrowserShowcase';
import { GitHubProjectSection } from './components/GitHubProjectSection';
import { EngineId, Locale, SearchEngine } from './types/browser';
import {
  GITHUB_INSTALL_COMMAND,
  GITHUB_REPO_SLUG,
  GITHUB_REPO_URL,
  getGitHubRepoKit,
} from './utils/githubRepoKit';

const STORAGE_KEY = 'quartz_browser_prefs_v6';
const WORKSTATION_IMAGE = '/src/assets/images/quartz_linux_workstation_1796778202459.jpg';

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.locale === 'en' || parsed.locale === 'ar') return parsed.locale;
      }
    } catch {
      // ignore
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
    return false;
  });

  const [engines, setEngines] = useState<SearchEngine[]>(INITIAL_ENGINES);
  const [defaultEngineId, setDefaultEngineId] = useState<EngineId>('meta');
  const [installMode, setInstallMode] = useState<'instant' | 'github' | 'upgrade'>('instant');
  const [copiedCmd, setCopiedCmd] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

  const LOCAL_INSTALL_COMMAND = 'bash ~/Downloads/install-quartz.sh';
  const UPGRADE_COMMAND = 'qb upgrade';
  const activeCommand =
    installMode === 'instant'
      ? LOCAL_INSTALL_COMMAND
      : installMode === 'github'
        ? GITHUB_INSTALL_COMMAND
        : UPGRADE_COMMAND;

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
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ locale, darkMode }));
    } catch {
      // ignore
    }
  }, [locale, darkMode]);

  const isAr = locale === 'ar';

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(activeCommand);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleDownloadInstaller = () => {
    const kit = getGitHubRepoKit();
    const blob = new Blob([kit.selfContainedInstallSh], {
      type: 'text/x-shellscript;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'install-quartz.sh';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleSelectDefaultEngine = (id: EngineId) => {
    setEngines((prev) => prev.map((e) => (e.id === id ? { ...e, enabled: true } : e)));
    setDefaultEngineId(id);
  };

  const comparisonRows = [
    {
      metric: isAr ? 'استهلاك الذاكرة (10 تبويبات)' : 'RAM Usage (10 tabs)',
      quartz: isAr ? '~180 MB (مع تجميد الخامل)' : '~180 MB (Auto Sleep)',
      chrome: '~1,450 MB',
      firefox: '~980 MB',
    },
    {
      metric: isAr ? 'تخطيط التبويبات' : 'Tab Architecture',
      quartz: isAr ? 'أفقي + شريط رأسي + عرض مقسم + مساحات عمل' : 'Capsule + Vertical Sidebar + Split View + Workspaces',
      chrome: isAr ? 'أفقي + مجموعات أساسية' : 'Horizontal + Basic Groups',
      firefox: isAr ? 'أفقي أو رأسي' : 'Horizontal / Vertical',
    },
    {
      metric: isAr ? 'الإضافات والتخصيص' : 'Extensions & Scripts',
      quartz: isAr ? 'إضافات مدمجة + UserScripts JS/CSS' : 'Built-in + Native JS/CSS UserScripts',
      chrome: isAr ? 'متجر إضافات' : 'Web Store Extensions',
      firefox: isAr ? 'متجر إضافات' : 'Add-ons Store',
    },
    {
      metric: isAr ? 'الخصوصية والدرع' : 'Privacy & Shield',
      quartz: isAr ? 'حجب إعلانات + تنظيف روابط التتبع تلقائياً' : 'Ad/Cookie Block + URL Tracking Cleaner',
      chrome: isAr ? 'يتطلب إضافات خارجية' : 'Requires 3rd-party extensions',
      firefox: isAr ? 'حماية تتبع قياسية' : 'Standard Tracking Protection',
    },
    {
      metric: isAr ? 'الحزم والتثبيت على لينكس' : 'Linux Native Packaging',
      quartz: '.deb · .rpm · .AppImage (مُثبّت ذكي موحد)',
      chrome: '.deb / .rpm',
      firefox: 'Tarball / Snap / Repo',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F] dark:bg-[#080A0F] dark:text-[#F5F5F7] transition-colors duration-200 relative overflow-x-hidden">
      {/* Subtle Apple + Google Ambient Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[660px] bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgba(26,115,232,0.11),transparent)] dark:bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgba(10,132,255,0.18),transparent)]"
      />

      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#080A0F]/80 backdrop-blur-2xl border-b border-black/[0.05] dark:border-white/[0.07]">
        <div className="max-w-[1100px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-lg font-bold text-[#1D1D1F] dark:text-white whitespace-nowrap shrink-0"
          >
            <span className="w-7 h-7 rounded-[9px] bg-gradient-to-br from-[#2B8CFF] via-[#1A73E8] to-[#0B57D0] flex items-center justify-center shadow-[0_4px_12px_-3px_rgba(26,115,232,0.45)] shrink-0">
              <svg viewBox="0 0 128 128" className="w-4 h-4" aria-hidden="true">
                <circle cx="64" cy="64" r="34" fill="none" stroke="#FFFFFF" strokeWidth="14" />
                <path d="M68 68 L94 94" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
              </svg>
            </span>
            <span>Quartz</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5F6368] dark:text-[#A1A1A6]">
            <a
              href="#top"
              className="hover:text-[#1D1D1F] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'التحميل' : 'Download'}
            </a>
            <a
              href="#preview"
              className="hover:text-[#1D1D1F] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'تجربة المتصفح' : 'Live Workspace'}
            </a>
            <a
              href="#compare"
              className="hover:text-[#1D1D1F] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'المقارنة' : 'Compare'}
            </a>
            <a
              href="#github-page"
              className="hover:text-[#1D1D1F] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              GitHub
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLocale(isAr ? 'en' : 'ar')}
              aria-label={isAr ? 'Switch to English' : 'التبديل للعربية'}
              className="px-2.5 py-1.5 rounded-full text-xs font-medium text-[#5F6368] dark:text-[#A1A1A6] hover:bg-black/[0.04] dark:hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'EN' : 'ع'}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={isAr ? 'تبديل المظهر' : 'Toggle theme'}
              className="p-2 rounded-full text-[#5F6368] dark:text-[#A1A1A6] hover:bg-black/[0.04] dark:hover:bg-white/[0.08] transition-colors shrink-0"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[#1A73E8] hover:bg-[#1558B0] dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] text-white shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span dir="ltr">{`github.com/${GITHUB_REPO_SLUG}`}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* Flagship Hero: Squircle Emblem + Calm Headline + Soft Rounded Install Box + Studio Hardware */}
        <section className="pt-14 pb-20 md:pt-20 md:pb-24 px-6">
          <div className="max-w-[820px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mx-auto mb-7 w-[68px] h-[68px] rounded-[20px] bg-gradient-to-br from-[#3495FF] via-[#1A73E8] to-[#0B57D0] flex items-center justify-center shadow-[0_20px_40px_-14px_rgba(26,115,232,0.5)] ring-1 ring-inset ring-white/25">
                <svg viewBox="0 0 128 128" className="w-9 h-9" aria-hidden="true">
                  <circle cx="64" cy="64" r="32" fill="none" stroke="#FFFFFF" strokeWidth="11" />
                  <path d="M68 68 L94 94" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" />
                </svg>
              </div>

              <h1
                className={`text-[clamp(2.15rem,4.8vw,3.75rem)] font-bold leading-[1.18] text-[#1D1D1F] dark:text-white text-balance ${
                  isAr ? '' : 'tracking-tight'
                }`}
              >
                {isAr
                  ? 'قوة المتصفحات الكبرى. بخفة وجمال أبل.'
                  : 'Giant browser power. Featherweight Apple calm.'}
              </h1>

              <p className="mt-5 text-base md:text-[1.15rem] text-[#5F6368] dark:text-[#A1A1A6] max-w-2xl mx-auto leading-relaxed">
                {isAr
                  ? 'متصفح حديث متكامل يجمع تنظيم التبويبات والـ Split View ودعم الإضافات وإعدادات Chrome وخصوصية Firefox فوق محرك GTK4 فائق السرعة.'
                  : 'A modern everyday browser combining Workspaces, Split View, full Extensions, Chromium-style Settings, and Firefox privacy on a featherweight GTK4 engine.'}
              </p>

              {/* Soft Frosted Rounded Install Box ("مربع ناعم") */}
              <div
                dir="ltr"
                className="mt-9 max-w-[700px] mx-auto rounded-[28px] bg-[#F8F9FA]/95 dark:bg-[#131722]/95 border border-black/[0.06] dark:border-white/[0.09] shadow-[0_24px_60px_-22px_rgba(26,115,232,0.18)] dark:shadow-[0_24px_60px_-22px_rgba(0,0,0,0.65)] p-2.5 sm:p-3 backdrop-blur-xl"
              >
                <div
                  dir={isAr ? 'rtl' : 'ltr'}
                  className="px-2 pb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="inline-flex items-center gap-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] p-1">
                    <button
                      type="button"
                      onClick={() => setInstallMode('instant')}
                      className={`px-3 py-1 rounded-full font-medium transition-colors whitespace-nowrap ${
                        installMode === 'instant'
                          ? 'bg-white dark:bg-[#232938] text-[#1D1D1F] dark:text-white shadow-2xs'
                          : 'text-[#5F6368] dark:text-[#A1A1A6]'
                      }`}
                    >
                      {isAr ? 'تثبيت فوري الآن' : 'Instant Local Install'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setInstallMode('github')}
                      className={`px-3 py-1 rounded-full font-medium transition-colors whitespace-nowrap ${
                        installMode === 'github'
                          ? 'bg-white dark:bg-[#232938] text-[#1D1D1F] dark:text-white shadow-2xs'
                          : 'text-[#5F6368] dark:text-[#A1A1A6]'
                      }`}
                    >
                      {isAr ? 'أمر GitHub' : 'GitHub Curl'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setInstallMode('upgrade')}
                      className={`px-3 py-1 rounded-full font-medium transition-colors whitespace-nowrap ${
                        installMode === 'upgrade'
                          ? 'bg-white dark:bg-[#232938] text-[#1D1D1F] dark:text-white shadow-2xs'
                          : 'text-[#5F6368] dark:text-[#A1A1A6]'
                      }`}
                    >
                      {isAr ? 'تحديث (qb upgrade)' : 'Upgrade (qb)'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadInstaller}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium bg-[#E8F0FE] dark:bg-[#17253D] text-[#1A73E8] dark:text-[#669DF6] hover:bg-[#D2E3FC] dark:hover:bg-[#1E3254] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تحميل install-quartz.sh' : 'Download install-quartz.sh'}</span>
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-[22px] bg-white dark:bg-[#0B0E15] border border-black/[0.05] dark:border-white/[0.07] px-4 py-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <Terminal className="w-4 h-4 text-[#1A73E8] dark:text-[#669DF6] shrink-0" />
                    <code className="text-xs md:text-[13px] font-mono text-[#1D1D1F] dark:text-[#E8EAED] overflow-x-auto whitespace-nowrap">
                      {activeCommand}
                    </code>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-medium bg-[#1A73E8] hover:bg-[#1558B0] dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>
                      {copiedCmd
                        ? isAr
                          ? 'تم النسخ'
                          : 'Copied'
                        : isAr
                          ? 'نسخ الأمر'
                          : 'Copy'}
                    </span>
                  </button>
                </div>

                <div
                  dir={isAr ? 'rtl' : 'ltr'}
                  className="mt-2.5 px-3 pb-0.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F6368] dark:text-[#A1A1A6]"
                >
                  <span>
                    {installMode === 'instant'
                      ? isAr
                        ? 'يعمل فوراً: حمّل install-quartz.sh ثم نفّذ الأمر أعلاه (يبني .deb أو .rpm أو .AppImage تلقائياً)'
                        : 'Works immediately: download install-quartz.sh and run the command above (.deb / .rpm / .AppImage)'
                      : installMode === 'github'
                        ? isAr
                          ? 'يكتشف توزيعتك تلقائياً ويثبّت الحزمة المناسبة من github.com/alyoxx/quartz'
                          : 'Auto-detects your distro and installs .deb, .rpm, or .AppImage from github.com/alyoxx/quartz'
                        : isAr
                          ? 'يُحدّث المتصفح لأحدث إصدار مباشرة من الطرفية (يعمل مع qb upgrade أو quartz-browser upgrade)'
                          : 'Upgrades Quartz Browser directly from terminal (supports qb upgrade or quartz-browser upgrade)'}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Studio Hardware Showcase in Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 md:mt-16 max-w-[1040px] mx-auto"
          >
            <div className="rounded-[32px] overflow-hidden border border-black/[0.06] dark:border-white/[0.09] shadow-[0_32px_90px_-30px_rgba(15,23,42,0.18)] dark:shadow-[0_32px_90px_-30px_rgba(0,0,0,0.8)] aspect-[16/9] bg-[#F5F5F7] dark:bg-[#13161D]">
              {!imageError ? (
                <img
                  src={WORKSTATION_IMAGE}
                  alt={isAr ? 'جهاز لينكس يعمل بمتصفح Quartz' : 'Linux workstation running Quartz'}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#E8F0FE] to-[#D2E3FC] dark:from-[#161B26] dark:to-[#0D1017]" />
              )}
            </div>
          </motion.div>
        </section>

        {/* Interactive Flagship Browser & SaaS Workspace Preview */}
        <section id="preview" className="py-20 md:py-28 px-6 border-t border-black/[0.05] dark:border-white/[0.07] bg-[#F8F9FA]/70 dark:bg-[#0B0E14]">
          <div className="max-w-[1080px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-medium text-[#1A73E8] dark:text-[#669DF6] mb-2">
                {isAr ? 'تجربة حية متكاملة' : 'Interactive Flagship Workspace'}
              </p>
              <h2
                className={`text-3xl md:text-[2.5rem] font-semibold leading-[1.2] text-[#1D1D1F] dark:text-white text-balance ${
                  isAr ? '' : 'tracking-tight'
                }`}
              >
                {isAr
                  ? 'جرّب الإضافات، التبويبات الرأسية، والعرض المقسم مباشرة.'
                  : 'Try Extensions, Vertical Tabs, Split View & Settings live.'}
              </h2>
            </div>

            <CleanBrowserShowcase
              locale={locale}
              engines={engines}
              defaultEngineId={defaultEngineId}
              onSelectDefaultEngine={handleSelectDefaultEngine}
            />
          </div>
        </section>

        {/* Flagship SaaS Capabilities Grid */}
        <section id="features" className="py-20 md:py-24 px-6 border-t border-black/[0.05] dark:border-white/[0.07]">
          <div className="max-w-[1040px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#E8F0FE] dark:bg-[#17253D] text-[#1A73E8] dark:text-[#669DF6] flex items-center justify-center mb-4">
                  <Columns2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-[#1D1D1F] dark:text-white mb-2">
                  {isAr ? 'نظام تبويبات ينافس الكبار' : 'Pro Tab System & Split View'}
                </h3>
                <p className="text-sm text-[#5F6368] dark:text-[#A1A1A6] leading-relaxed">
                  {isAr
                    ? 'تبويبات أفقية أو شريط رأسي، مساحات عمل (الشخصي/العمل/التطوير)، تثبيت التبويبات، وعرض صفحتين جنباً إلى جنب.'
                    : 'Toggle Capsule Tabs or Vertical Sidebar, organize Workspaces, Pin tabs, and browse side-by-side.'}
                </p>
              </div>

              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#E8F0FE] dark:bg-[#17253D] text-[#1A73E8] dark:text-[#669DF6] flex items-center justify-center mb-4">
                  <Puzzle className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-[#1D1D1F] dark:text-white mb-2">
                  {isAr ? 'دعم كامل للإضافات و UserScripts' : 'Native Extensions & Scripts'}
                </h3>
                <p className="text-sm text-[#5F6368] dark:text-[#A1A1A6] leading-relaxed">
                  {isAr
                    ? 'إضافات مدمجة فورية (uBlock Lite و Dark Web وتنظيف الروابط ووضع القراءة) مع تحميل ملفات .js و .css الخاصة بك.'
                    : 'Instant built-in extensions plus native WebKit UserScript (.js) and UserStyle (.css) loading.'}
                </p>
              </div>

              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#E8F0FE] dark:bg-[#17253D] text-[#1A73E8] dark:text-[#669DF6] flex items-center justify-center mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-[#1D1D1F] dark:text-white mb-2">
                  {isAr ? 'أداء خفيف وتجميد ذكي للذاكرة' : 'Memory Saver & Speed'}
                </h3>
                <p className="text-sm text-[#5F6368] dark:text-[#A1A1A6] leading-relaxed">
                  {isAr
                    ? 'مبني بالـ Rust مع mimalloc ومؤقت إراحة مستوحى من Chromium لإبقاء الذاكرة أقل بـ 6 أضعاف.'
                    : 'Written in Rust with mimalloc and Chromium-style idle tab hibernation for ultra-low RAM.'}
                </p>
              </div>

              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#E8F0FE] dark:bg-[#17253D] text-[#1A73E8] dark:text-[#669DF6] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-[#1D1D1F] dark:text-white mb-2">
                  {isAr ? 'إعدادات واضحة وخصوصية صارمة' : 'Structured Settings & Privacy'}
                </h3>
                <p className="text-sm text-[#5F6368] dark:text-[#A1A1A6] leading-relaxed">
                  {isAr
                    ? 'إعدادات مقسمة بوضوح، لوحة أوامر ⌘K، عزل للتبويبات الخاصة، وحذف معلمات التتبع utm تلقائياً.'
                    : 'Categorized Chromium-style Settings, ⌘K Command Palette, ephemeral Private Tabs, and URL tracking cleanup.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Clean SaaS Comparison Sheet: Quartz vs Chrome vs Firefox */}
        <section id="compare" className="py-20 md:py-24 px-6 border-t border-black/[0.05] dark:border-white/[0.07] bg-[#F8F9FA]/60 dark:bg-[#0B0E14]">
          <div className="max-w-[1040px] mx-auto">
            <div className="max-w-xl mb-10">
              <p className="text-xs font-medium text-[#1A73E8] dark:text-[#669DF6] mb-2">
                {isAr ? 'لماذا Quartz؟' : 'Architecture Comparison'}
              </p>
              <h2
                className={`text-3xl md:text-[2.25rem] font-semibold leading-[1.2] text-[#1D1D1F] dark:text-white ${
                  isAr ? '' : 'tracking-tight'
                }`}
              >
                {isAr ? 'مصمم لينافس العمالقة دون ثقلهم.' : 'Built to rival the giants without their bloat.'}
              </h2>
            </div>

            <div className="rounded-[28px] bg-white dark:bg-[#13161D] border border-black/[0.06] dark:border-white/[0.09] overflow-hidden shadow-[0_20px_50px_-28px_rgba(15,23,42,0.12)]">
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFC] dark:bg-[#171B24]">
                      <th className="py-4 px-5 text-start font-semibold text-xs uppercase tracking-wider text-[#6E6E73] dark:text-[#A1A1A6]">
                        {isAr ? 'الميزة' : 'Capability'}
                      </th>
                      <th className="py-4 px-5 text-start font-bold text-[#1A73E8] dark:text-[#60A5FA]">
                        Quartz v1.0
                      </th>
                      <th className="py-4 px-5 text-start font-semibold text-[#5F6368] dark:text-[#A1A1A6]">
                        Chrome / Chromium
                      </th>
                      <th className="py-4 px-5 text-start font-semibold text-[#5F6368] dark:text-[#A1A1A6]">
                        Firefox
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                    {comparisonRows.map((row) => (
                      <tr key={row.metric} className="hover:bg-black/[0.015] dark:hover:bg-white/[0.02]">
                        <td className="py-4 px-5 font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {row.metric}
                        </td>
                        <td className="py-4 px-5 font-semibold text-[#0071E3] dark:text-[#60A5FA] tabular-nums">
                          {row.quartz}
                        </td>
                        <td className="py-4 px-5 text-[#5F6368] dark:text-[#A1A1A6] tabular-nums">
                          {row.chrome}
                        </td>
                        <td className="py-4 px-5 text-[#5F6368] dark:text-[#A1A1A6] tabular-nums">
                          {row.firefox}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Strong GitHub Project Page & Release Kit */}
        <GitHubProjectSection locale={locale} />
      </main>

      <footer className="border-t border-black/[0.06] dark:border-white/[0.07] py-10 px-6 bg-white dark:bg-[#080A0F]">
        <div className="max-w-[1040px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-[#1D1D1F] dark:text-white">Quartz v1.0</span>
            <span aria-hidden="true">·</span>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="hover:text-[#1A73E8] dark:hover:text-[#669DF6] transition-colors"
            >
              github.com/alyoxx/quartz
            </a>
          </div>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'التحميل' : 'Download'}
            </a>
            <a href="#preview" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'تجربة المتصفح' : 'Live Workspace'}
            </a>
            <a href="#compare" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'المقارنة' : 'Compare'}
            </a>
            <a href="#github-page" className="hover:text-[#1D1D1F] dark:hover:text-white">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
