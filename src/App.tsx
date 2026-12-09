import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Download, ExternalLink, Moon, Sun, Terminal } from 'lucide-react';
import { INITIAL_ENGINES } from './data/engines';
import { QuartzBrowserWorkspace } from './components/QuartzBrowserWorkspace';
import { GitHubProjectSection } from './components/GitHubProjectSection';
import { EngineId, Locale, MemoryConfig, SearchEngine } from './types/browser';
import {
  GITHUB_INSTALL_COMMAND,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_SLUG,
  GITHUB_REPO_URL,
  getGitHubRepoKit,
} from './utils/githubRepoKit';

const STORAGE_KEY = 'quartz_browser_prefs_v5';
const WORKSTATION_IMAGE = '/src/assets/images/quartz_linux_workstation_1796778202459.jpg';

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

type InstallTarget = 'auto' | 'deb' | 'rpm' | 'appimage';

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
    return false;
  });

  const [engines, setEngines] = useState<SearchEngine[]>(INITIAL_ENGINES);
  const [defaultEngineId, setDefaultEngineId] = useState<EngineId>('meta');
  const [memoryConfig, setMemoryConfig] = useState<MemoryConfig>(DEFAULT_MEMORY_CONFIG);
  const [installTarget, setInstallTarget] = useState<InstallTarget>('auto');
  const [copiedCmd, setCopiedCmd] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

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

  const installCommands: Record<InstallTarget, string> = {
    auto: GITHUB_INSTALL_COMMAND,
    deb: `curl -fsSLO ${GITHUB_RELEASES_URL}/download/quartz-browser_amd64.deb && sudo apt install -y ./quartz-browser_amd64.deb`,
    rpm: `sudo dnf install -y ${GITHUB_RELEASES_URL}/download/quartz-browser-x86_64.rpm`,
    appimage: `curl -fsSLO ${GITHUB_RELEASES_URL}/download/Quartz-Browser-x86_64.AppImage && chmod +x Quartz-Browser-x86_64.AppImage && ./Quartz-Browser-x86_64.AppImage`,
  };

  const activeCommand = installCommands[installTarget];

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(activeCommand);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadInstaller = () => {
    const kit = getGitHubRepoKit();
    const blob = new Blob([kit.installSh], { type: 'text/x-shellscript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'install.sh';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleSelectDefaultEngine = (id: EngineId) => {
    setEngines((prev) =>
      prev.map((e) => (e.id === id ? { ...e, enabled: true } : e))
    );
    setDefaultEngineId(id);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1D1D1F] dark:bg-[#0A0C10] dark:text-[#F5F5F7] transition-colors duration-200">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F8F9FA]/85 dark:bg-[#0A0C10]/85 backdrop-blur-xl border-b border-black/6 dark:border-white/8">
        <div className="max-w-[1140px] mx-auto px-6 h-15 flex items-center justify-between gap-8">
          <a
            href="#download"
            className="text-lg font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap shrink-0"
          >
            Quartz
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5F6368] dark:text-[#A1A1A6]">
            <a
              href="#download"
              className="hover:text-[#1D1D1F] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'التحميل' : 'Download'}
            </a>
            <a
              href="#features"
              className="hover:text-[#1D1D1F] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'المميزات' : 'Features'}
            </a>
            <a
              href="#preview"
              className="hover:text-[#1D1D1F] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'تجربة المتصفح' : 'Preview'}
            </a>
            <a
              href="#github-page"
              className="hover:text-[#1D1D1F] dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'صفحة GitHub' : 'GitHub Page'}
            </a>
          </nav>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[#1A73E8] hover:bg-[#1558B0] dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span dir="ltr">{`github.com/${GITHUB_REPO_SLUG}`}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <main>
        {/* Google Clarity + Apple Minimalist Hero with Soft Install Box */}
        <section id="download" className="pt-14 pb-16 md:pt-20 md:pb-24 px-6">
          <div className="max-w-[920px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#5F6368] dark:text-[#A1A1A6] mb-4">
                <span>{isAr ? 'متصفح لينكس مجاني ومفتوح المصدر' : 'Free & Open-Source Linux Browser'}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="text-[#1A73E8] dark:text-[#0A84FF] font-medium hover:underline"
                >
                  github.com/alyoxx/quartz
                </a>
                <span aria-hidden="true">·</span>
                <span>.deb · .rpm · .AppImage</span>
              </div>

              <h1 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold leading-[1.12] tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] text-balance max-w-3xl mx-auto">
                {isAr
                  ? 'متصفح هادئ وخفيف لِلينكس. تثبّته في ثانية واحدة.'
                  : 'A calm, fast browser for Linux. Installed in one click.'}
              </h1>

              <p className="mt-4 text-base md:text-lg text-[#5F6368] dark:text-[#A1A1A6] max-w-2xl mx-auto leading-relaxed">
                {isAr
                  ? 'مصمم ببساطة جوجل ولمسة أبل بدون أي تعقيد. انسخ الأمر التالي في الطرفية ليتعرّف تلقائياً على جهازك.'
                  : 'Crafted with Apple elegance and Google clarity. Paste one command and Quartz picks the right package for your system.'}
              </p>

              {/* Soft Rounded Download Card ("مربع ناعم") */}
              <div className="mt-9 p-6 md:p-8 rounded-[32px] bg-white dark:bg-[#13161D] border border-black/8 dark:border-white/10 shadow-[0_14px_45px_-20px_rgba(26,115,232,0.18)] dark:shadow-none text-start">
                {/* Clean Package Selector Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#F1F3F4] dark:bg-[#1C2029]">
                    {(
                      [
                        { id: 'auto', labelAr: 'تثبيت تلقائي', labelEn: 'Auto Detect' },
                        { id: 'deb', labelAr: 'Debian / Ubuntu (.deb)', labelEn: 'Debian / Ubuntu (.deb)' },
                        { id: 'rpm', labelAr: 'Fedora (.rpm)', labelEn: 'Fedora (.rpm)' },
                        { id: 'appimage', labelAr: 'باقي التوزيعات (.AppImage)', labelEn: 'Other Distros (.AppImage)' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setInstallTarget(item.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          installTarget === item.id
                            ? 'bg-white dark:bg-[#2A2F3B] text-[#1D1D1F] dark:text-white shadow-2xs'
                            : 'text-[#5F6368] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                        }`}
                      >
                        {isAr ? item.labelAr : item.labelEn}
                      </button>
                    ))}
                  </div>

                  {/* Subtle Locale & Theme Switcher */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setLocale(isAr ? 'en' : 'ar')}
                      className="px-3 py-1.5 rounded-full text-xs font-medium text-[#5F6368] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/8 transition-colors whitespace-nowrap"
                    >
                      {isAr ? 'English' : 'العربية'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDarkMode((d) => !d)}
                      aria-label={isAr ? 'تبديل المظهر' : 'Toggle theme'}
                      className="p-2 rounded-full text-[#5F6368] dark:text-[#A1A1A6] hover:bg-black/5 dark:hover:bg-white/8 transition-colors"
                    >
                      {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Google-Search-Like Soft Pill Command Box */}
                <div
                  dir="ltr"
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-2xl sm:rounded-full bg-[#F1F3F4] dark:bg-[#0B0D12] border border-black/6 dark:border-white/8"
                >
                  <div className="flex items-center gap-3 min-w-0 px-1">
                    <Terminal className="w-4 h-4 text-[#1A73E8] dark:text-[#0A84FF] shrink-0" />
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
                          : 'Copy Command'}
                    </span>
                  </button>
                </div>

                {/* Friendly Non-Technical Routing Note + Direct Links */}
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5F6368] dark:text-[#A1A1A6] px-1">
                  <span>
                    {installTarget === 'auto'
                      ? isAr
                        ? 'يكتشف نظامك تلقائياً: ديبيان وأوبونتو (.deb) · فيدورا (.rpm) · باقي التوزيعات (.AppImage).'
                        : 'Auto-selects .deb for Debian/Ubuntu, .rpm for Fedora, or .AppImage for any other distro.'
                      : installTarget === 'deb'
                        ? isAr
                          ? 'مناسب لـ Ubuntu وDebian وLinux Mint وPop!_OS.'
                          : 'Ready for Ubuntu, Debian, Linux Mint, and Pop!_OS.'
                        : installTarget === 'rpm'
                          ? isAr
                            ? 'مناسب لـ Fedora وopenSUSE وتوزيعات Red Hat.'
                            : 'Ready for Fedora, openSUSE, and RHEL-based systems.'
                          : isAr
                            ? 'يعمل مباشرة على Arch وManjaro وVoid وأي توزيعة لينكس أخرى.'
                            : 'Universal package for Arch, Manjaro, Void, Alpine, and any other Linux.'}
                  </span>

                  <div className="flex items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={handleDownloadInstaller}
                      className="inline-flex items-center gap-1 font-medium text-[#1A73E8] dark:text-[#0A84FF] hover:underline whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تحميل install.sh' : 'Download install.sh'}</span>
                    </button>
                    <a
                      href={GITHUB_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:underline whitespace-nowrap"
                    >
                      <span>{isAr ? 'مستودع GitHub' : 'GitHub Repo'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Clean Google + Apple Asymmetric Bento Features (Zero Technical Clutter) */}
        <section
          id="features"
          className="py-16 md:py-20 border-t border-black/6 dark:border-white/8"
        >
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] mb-2">
                {isAr ? 'لماذا Quartz؟' : 'Why Quartz?'}
              </p>
              <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] text-balance">
                {isAr
                  ? 'كل ما تحتاجه للتصفح اليومي بدون ثقل أو تعقيد'
                  : 'Everything you need for daily browsing, without the bloat'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-[24px] bg-white dark:bg-[#13161D] border border-black/8 dark:border-white/8 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                      {isAr ? 'خفيف على جهازك وبطاريتك' : 'Kind to your battery & memory'}
                    </h3>
                    <p className="text-sm text-[#5F6368] dark:text-[#A1A1A6] leading-relaxed">
                      {isAr
                        ? 'يفتح في لحظة ويريح التبويبات التي لا تستخدمها تلقائياً ليبقى حاسوبك سريعاً وهادئاً.'
                        : 'Opens instantaneously and quietly rests idle tabs so your laptop stays cool and responsive.'}
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-[24px] bg-white dark:bg-[#13161D] border border-black/8 dark:border-white/8 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                      {isAr ? 'متوافق مع كل توزيعات لينكس' : 'Built for every Linux distro'}
                    </h3>
                    <p className="text-sm text-[#5F6368] dark:text-[#A1A1A6] leading-relaxed">
                      {isAr
                        ? 'حزم .deb لديبيان وأوبونتو، .rpm لفيدورا، و.AppImage لأي توزيعة أخرى بضغطة واحدة.'
                        : 'Official .deb for Debian & Ubuntu, .rpm for Fedora, and universal .AppImage everywhere else.'}
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-[24px] bg-white dark:bg-[#13161D] border border-black/8 dark:border-white/8 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                      {isAr ? 'بحث أسرع وخصوصية مدمجة' : 'Faster search, private by default'}
                    </h3>
                    <p className="text-sm text-[#5F6368] dark:text-[#A1A1A6] leading-relaxed">
                      {isAr
                        ? 'بدّل بين محركات البحث المفضلة لديك من نفس شريط العنوان مع حجب تلقائي لنوافذ الكوكيز.'
                        : 'Switch effortlessly between your favorite search engines with built-in cookie banner removal.'}
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-[24px] bg-white dark:bg-[#13161D] border border-black/8 dark:border-white/8 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                      {isAr ? 'شفاف ومفتوح المصدر' : 'Open source on GitHub'}
                    </h3>
                    <p className="text-sm text-[#5F6368] dark:text-[#A1A1A6] leading-relaxed">
                      {isAr
                        ? 'يمكنك فحص الشفرة وتنزيل جميع الإصدارات مباشرة من github.com/alyoxx/quartz.'
                        : 'Inspect the source and grab every release directly from github.com/alyoxx/quartz.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Hardware Showcase Card */}
              <div className="lg:col-span-5 rounded-[24px] overflow-hidden border border-black/8 dark:border-white/10 bg-white dark:bg-[#13161D] relative min-h-[300px] flex flex-col justify-end">
                {!imageError ? (
                  <img
                    src={WORKSTATION_IMAGE}
                    alt={isAr ? 'حاسوب لينكس يعمل عليه متصفح Quartz' : 'Linux workstation running Quartz browser'}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#E8F0FE] to-[#D2E3FC] dark:from-[#161B26] dark:to-[#0D1017]" />
                )}
                <div className="relative z-10 p-7 bg-gradient-to-t from-black/80 via-black/35 to-transparent text-white">
                  <p className="text-xs text-white/80 mb-1">
                    {isAr ? 'واجهة أبل صافية · بساطة جوجل' : 'Apple Minimalism · Google Clarity'}
                  </p>
                  <p className="text-lg font-semibold leading-snug">
                    {isAr
                      ? 'مصمم ليمنحك مساحة هادئة للقراءة والعمل على لينكس.'
                      : 'Designed to give you a calm, distraction-free space on Linux.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Interactive Browser Experience */}
        <section
          id="preview"
          className="py-16 md:py-20 border-t border-black/6 dark:border-white/8"
        >
          <div className="max-w-[1220px] mx-auto px-6">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] mb-2">
                {isAr ? 'جرّبه الآن' : 'Try it live'}
              </p>
              <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] text-balance">
                {isAr
                  ? 'شاهد كيف يبدو التصفح داخل Quartz'
                  : 'Experience Quartz right in your browser'}
              </h2>
            </div>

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

        {/* Strong GitHub Project Page & Release Kit */}
        <GitHubProjectSection locale={locale} />
      </main>

      <footer className="border-t border-black/6 dark:border-white/8 py-10 px-6">
        <div className="max-w-[1140px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5F6368] dark:text-[#A1A1A6]">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Quartz</span>
            <span aria-hidden="true">·</span>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="hover:text-[#1A73E8] dark:hover:text-[#0A84FF] transition-colors"
            >
              github.com/alyoxx/quartz
            </a>
          </div>
          <div className="flex items-center gap-5">
            <a href="#download" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'التحميل' : 'Download'}
            </a>
            <a href="#features" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'المميزات' : 'Features'}
            </a>
            <a href="#preview" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'تجربة المتصفح' : 'Preview'}
            </a>
            <a href="#github-page" className="hover:text-[#1D1D1F] dark:hover:text-white">
              {isAr ? 'صفحة GitHub' : 'GitHub Page'}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
