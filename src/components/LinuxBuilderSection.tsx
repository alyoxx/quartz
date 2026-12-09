import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, Play, Terminal, Trash2 } from 'lucide-react';
import {
  AccentPreset,
  EngineId,
  Locale,
  MemoryConfig,
  SearchEngine,
} from '../types/browser';
import { ACCENT_HEX, CodeLanguage, generateLinuxProject } from '../utils/linuxCodeGenerator';

interface LinuxBuilderSectionProps {
  locale: Locale;
  engines: SearchEngine[];
  defaultEngineId: EngineId;
  memoryConfig: MemoryConfig;
  onChangeMemoryConfig: (next: MemoryConfig) => void;
  darkMode: boolean;
}

type FileTab = 'installer' | 'main' | 'style' | 'manifest' | 'desktop' | 'uninstaller';

export const LinuxBuilderSection: React.FC<LinuxBuilderSectionProps> = ({
  locale,
  engines,
  defaultEngineId,
  memoryConfig,
  onChangeMemoryConfig,
  darkMode,
}) => {
  const isAr = locale === 'ar';
  const [codeLang, setCodeLang] = useState<CodeLanguage>('rust');
  const [activeFile, setActiveFile] = useState<FileTab>('installer');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showCode, setShowCode] = useState<boolean>(false);
  const [simDistro, setSimDistro] = useState<'ubuntu' | 'arch' | 'fedora' | 'opensuse'>('ubuntu');
  const [simRunning, setSimRunning] = useState<boolean>(false);
  const [simStep, setSimStep] = useState<number>(0);

  const files = useMemo(
    () => generateLinuxProject(engines, defaultEngineId, memoryConfig, codeLang, darkMode),
    [engines, defaultEngineId, memoryConfig, codeLang, darkMode]
  );

  function toBase64Utf8(str: string): string {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  const localRunCommand = 'bash ~/Downloads/install-quartz.sh';
  const selfContainedPasteCommand = useMemo(
    () => `printf '%s' '${toBase64Utf8(files.installerCode)}' | base64 -d | bash`,
    [files.installerCode]
  );

  const distroLogs = useMemo(() => {
    const pkgCmd =
      simDistro === 'arch'
        ? 'pacman -Sy --needed gtk4 webkitgtk-6.0 base-devel'
        : simDistro === 'fedora'
          ? 'dnf install -y gtk4-devel webkitgtk6.0-devel gcc'
          : simDistro === 'opensuse'
            ? 'zypper install -y gtk4-devel webkitgtk6-devel gcc'
            : 'apt-get install -y libgtk-4-dev libwebkitgtk-6.0-dev build-essential';
    const pretty =
      simDistro === 'arch'
        ? 'Arch Linux / Manjaro'
        : simDistro === 'fedora'
          ? 'Fedora Workstation 41'
          : simDistro === 'opensuse'
            ? 'openSUSE Tumbleweed'
            : 'Ubuntu 24.04 / Linux Mint 22';

    return [
      `$ bash install-quartz.sh`,
      `[1/5] Detected Linux distribution: ${pretty}`,
      `[2/5] Installing native packages: ${pkgCmd}`,
      `[3/5] Compiling Quartz (${codeLang === 'rust' ? 'Rust + mimalloc + LTO' : 'C23 -O3 -flto'})...`,
      `[4/5] Installed /usr/local/bin/quartz-browser (4.8 MB) & SVG icon`,
      `[5/5] Registered ~/.local/share/applications/quartz-browser.desktop`,
      `Done! Quartz Browser is now inside your Linux Applications Menu.`,
    ];
  }, [simDistro, codeLang]);

  useEffect(() => {
    if (!simRunning) return;
    if (simStep >= distroLogs.length) {
      setSimRunning(false);
      return;
    }
    const timer = setTimeout(() => setSimStep((s) => s + 1), 420);
    return () => clearTimeout(timer);
  }, [simRunning, simStep, distroLogs.length]);

  const startSimulation = () => {
    setSimStep(1);
    setSimRunning(true);
  };

  const activeContent =
    activeFile === 'main'
      ? files.mainCode
      : activeFile === 'style'
        ? files.styleCode
        : activeFile === 'manifest'
          ? files.manifestCode
          : activeFile === 'desktop'
            ? files.desktopCode
            : activeFile === 'uninstaller'
              ? files.uninstallerCode
              : files.installerCode;

  const activeFileName =
    activeFile === 'main'
      ? files.mainName
      : activeFile === 'style'
        ? files.styleName
        : activeFile === 'manifest'
          ? files.manifestName
          : activeFile === 'desktop'
            ? files.desktopName
            : activeFile === 'uninstaller'
              ? files.uninstallerName
              : files.installerName;

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked in restricted frame
    }
  };

  const downloadScript = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/x-shellscript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="linux-build"
      className="py-16 md:py-20 border-t border-black/8 dark:border-white/8"
    >
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0A84FF] mb-2">
              {isAr ? '03. التثبيت التلقائي وتخصيص النسخة' : '03. Custom Builder & Auto-Installer'}
            </p>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] text-balance">
              {isAr
                ? 'خصّص متصفحك وثبّته بأمر واحد داخل قائمة تطبيقات لينكس'
                : 'Customize your build and install straight into your Linux Apps Menu'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Accent Preset Customizer */}
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/[0.045] dark:bg-white/[0.06]">
              <span className="text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] mx-1">
                {isAr ? 'لون المتصفح:' : 'Accent:'}
              </span>
              {(Object.keys(ACCENT_HEX) as AccentPreset[]).map((key) => {
                const color = darkMode ? ACCENT_HEX[key].dark : ACCENT_HEX[key].light;
                const selected = memoryConfig.accentPreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-label={ACCENT_HEX[key].labelEn}
                    onClick={() =>
                      onChangeMemoryConfig({ ...memoryConfig, accentPreset: key })
                    }
                    className={`w-5 h-5 rounded-full transition-transform ${
                      selected ? 'scale-115 ring-2 ring-white dark:ring-white/80' : 'opacity-75 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                );
              })}
            </div>

            <div className="inline-flex p-1 rounded-xl bg-black/[0.045] dark:bg-white/[0.06]">
              <button
                type="button"
                onClick={() => setCodeLang('rust')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  codeLang === 'rust'
                    ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-xs'
                    : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                }`}
              >
                Rust + GTK4
              </button>
              <button
                type="button"
                onClick={() => setCodeLang('c')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  codeLang === 'c'
                    ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-xs'
                    : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                }`}
              >
                C23 + WebKitGTK
              </button>
            </div>
          </div>
        </div>

        {/* Heroic 1-Step Auto-Installer Box + Interactive Terminal Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-7 p-6 md:p-7 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#111318] flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
                {isAr
                  ? 'التثبيت التلقائي الفوري (يتعرّف على توزيعتك)'
                  : 'Instant Auto-Detecting Linux Installer'}
              </h3>
              <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mb-5">
                {isAr
                  ? 'يثبت GTK4 وWebKitGTK 6.0، يبني متصفحك بإضافاتك ولونك المختار، ويضعه داخل قائمة التطبيقات.'
                  : 'Installs GTK4 & WebKitGTK 6.0, compiles your custom browser, and registers it in your Apps Menu.'}
              </p>

              <div
                dir="ltr"
                className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#090A0D] text-[#E5E5EA] border border-white/10 overflow-x-auto mb-5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Terminal className="w-4 h-4 text-[#0A84FF] shrink-0" />
                  <code className="text-xs font-mono whitespace-nowrap">{localRunCommand}</code>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyText(localRunCommand, 'localcmd')}
                  className="text-[11px] font-medium text-[#0A84FF] hover:underline whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'localcmd'
                    ? isAr
                      ? 'تم النسخ'
                      : 'Copied'
                    : isAr
                      ? 'نسخ'
                      : 'Copy'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => downloadScript('install-quartz.sh', files.installerCode)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-medium bg-[#0A84FF] hover:bg-[#0071E3] text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>{isAr ? 'تحميل install-quartz.sh' : 'Download install-quartz.sh'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyText(selfContainedPasteCommand, 'oneliner')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-black/12 dark:border-white/12 bg-[#F5F5F7] dark:bg-[#1A1D24] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#0A84FF] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'oneliner' ? (
                    <Check className="w-4 h-4 text-[#30D158]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>
                    {copiedKey === 'oneliner'
                      ? isAr
                        ? 'تم نسخ الأمر — الصقه في الطرفية'
                        : 'Copied — Paste in Terminal'
                      : isAr
                        ? 'نسخ أمر التثبيت المباشر (بدون تحميل)'
                        : 'Copy Direct Terminal Command'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => downloadScript('uninstall-quartz.sh', files.uninstallerCode)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#FF453A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'سكريبت الإزالة' : 'Uninstaller'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-black/8 dark:border-white/8 text-xs">
              <div>
                <div className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {isAr ? 'كشف التوزيعة' : 'Distro Detect'}
                </div>
                <div className="text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                  Ubuntu · Arch · Fedora
                </div>
              </div>
              <div>
                <div className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {isAr ? 'إضافات أصلية' : 'Native Addons'}
                </div>
                <div className="text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                  {memoryConfig.extensions.cookieKiller ? 'Cookie Killer · ' : ''}
                  {memoryConfig.extensions.forceDarkWeb ? 'Dark Web' : 'Fast DOM'}
                </div>
              </div>
              <div>
                <div className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {isAr ? 'قائمة التطبيقات' : 'Apps Menu'}
                </div>
                <div className="text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                  .desktop + SVG Icon
                </div>
              </div>
            </div>
          </div>

          {/* Live Terminal Installation Simulator */}
          <div className="lg:col-span-5 rounded-3xl border border-black/10 dark:border-white/10 bg-[#0B0D11] text-[#E5E5EA] p-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                <span className="text-xs font-medium text-white/80">
                  {isAr ? 'محاكي التثبيت الحي' : 'Live Install Preview'}
                </span>
                <div className="inline-flex p-0.5 rounded-lg bg-white/[0.06]">
                  {(['ubuntu', 'arch', 'fedora', 'opensuse'] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setSimDistro(d);
                        setSimStep(0);
                        setSimRunning(false);
                      }}
                      className={`px-2 py-1 rounded-md text-[10px] font-medium capitalize transition-colors whitespace-nowrap ${
                        simDistro === d ? 'bg-[#0A84FF] text-white' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div dir="ltr" className="font-mono text-[11px] leading-6 min-h-[180px] space-y-1">
                {simStep === 0 ? (
                  <div className="text-white/45 py-8 text-center">
                    {isAr
                      ? 'اضغط تشغيل لمحاكاة التثبيت على التوزيعة المختارة'
                      : 'Click Preview to watch distro detection & installation'}
                  </div>
                ) : (
                  distroLogs.slice(0, simStep).map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.startsWith('Done!')
                          ? 'text-[#30D158] font-semibold'
                          : line.startsWith('$')
                            ? 'text-[#0A84FF]'
                            : 'text-white/85'
                      }
                    >
                      {line}
                    </div>
                  ))
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={startSimulation}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-medium bg-white/10 hover:bg-white/15 text-white transition-colors"
            >
              <Play className="w-3.5 h-3.5 text-[#30D158]" />
              <span>
                {simRunning
                  ? isAr
                    ? 'جارٍ المحاكاة...'
                    : 'Simulating...'
                  : isAr
                    ? 'تشغيل محاكاة التثبيت الحي'
                    : 'Run Live Install Preview'}
              </span>
            </button>
          </div>
        </div>

        {/* Optional Source Code Inspector Toggle */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
            {isAr
              ? 'ملفات المشروع المولدة حسب إعداداتك وإضافاتك:'
              : 'Generated project source & desktop launcher files:'}
          </span>
          <button
            type="button"
            onClick={() => setShowCode((s) => !s)}
            className="text-xs font-medium text-[#0A84FF] hover:underline whitespace-nowrap"
          >
            {showCode
              ? isAr
                ? 'إخفاء الشفرة المصدرية'
                : 'Hide Source Inspector'
              : isAr
                ? 'عرض وفحص الشفرة المصدرية'
                : 'Inspect Generated Code'}
          </button>
        </div>

        {showCode ? (
          <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/12 bg-[#16181D] text-[#F5F5F7]">
            <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#1C1F26]">
              <div dir="ltr" className="flex items-center gap-1.5 overflow-x-auto">
                {(
                  [
                    { id: 'installer', label: files.installerName },
                    { id: 'main', label: files.mainName },
                    { id: 'style', label: files.styleName },
                    { id: 'manifest', label: files.manifestName },
                    { id: 'desktop', label: files.desktopName },
                    { id: 'uninstaller', label: files.uninstallerName },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFile(tab.id)}
                    className={`px-3 py-1 rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
                      activeFile === tab.id
                        ? 'bg-white/15 text-white'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleCopyText(activeContent, 'file')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/15 text-white transition-colors whitespace-nowrap shrink-0"
              >
                {copiedKey === 'file' ? (
                  <Check className="w-3.5 h-3.5 text-[#30D158]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>
                  {copiedKey === 'file'
                    ? isAr
                      ? 'تم النسخ'
                      : 'Copied'
                    : isAr
                      ? `نسخ ${activeFileName}`
                      : `Copy ${activeFileName}`}
                </span>
              </button>
            </div>

            <pre
              dir="ltr"
              className="p-5 text-xs leading-6 font-mono text-[#E5E5EA] overflow-x-auto max-h-[460px] overflow-y-auto"
            >
              <code>{activeContent}</code>
            </pre>
          </div>
        ) : null}
      </div>
    </section>
  );
};
