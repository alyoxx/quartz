import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileCode2 } from 'lucide-react';
import { Locale } from '../types/browser';
import {
  GITHUB_INSTALL_COMMAND,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_SLUG,
  GITHUB_REPO_URL,
  getGitHubRepoKit,
} from '../utils/githubRepoKit';

interface GitHubProjectSectionProps {
  locale: Locale;
}

type RepoFileKey =
  | 'readme'
  | 'install'
  | 'workflow'
  | 'deb'
  | 'rpm'
  | 'appimage'
  | 'mainrs'
  | 'cargo';

export const GitHubProjectSection: React.FC<GitHubProjectSectionProps> = ({ locale }) => {
  const isAr = locale === 'ar';
  const kit = useMemo(() => getGitHubRepoKit(), []);
  const [showFiles, setShowFiles] = useState<boolean>(false);
  const [activeKey, setActiveKey] = useState<RepoFileKey>('readme');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const fileEntries: Array<{ key: RepoFileKey; label: string; filename: string; content: string }> = [
    { key: 'readme', label: 'README.md', filename: 'README.md', content: kit.readmeMd },
    { key: 'install', label: 'install.sh', filename: 'install.sh', content: kit.installSh },
    { key: 'workflow', label: 'release.yml', filename: 'release.yml', content: kit.releaseYml },
    { key: 'deb', label: 'build-deb.sh', filename: 'build-deb.sh', content: kit.buildDebSh },
    { key: 'rpm', label: 'build-rpm.sh', filename: 'build-rpm.sh', content: kit.buildRpmSh },
    { key: 'appimage', label: 'build-appimage.sh', filename: 'build-appimage.sh', content: kit.buildAppImageSh },
    { key: 'mainrs', label: 'src/main.rs', filename: 'main.rs', content: kit.mainRs },
    { key: 'cargo', label: 'Cargo.toml', filename: 'Cargo.toml', content: kit.cargoToml },
  ];

  const activeEntry = fileEntries.find((f) => f.key === activeKey) || fileEntries[0];

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const packageRows = [
    {
      format: '.deb',
      distros: isAr ? 'Debian · Ubuntu · Linux Mint · Pop!_OS' : 'Debian · Ubuntu · Linux Mint · Pop!_OS',
      file: 'quartz-browser_amd64.deb',
      scriptName: 'build-deb.sh',
      script: kit.buildDebSh,
    },
    {
      format: '.rpm',
      distros: isAr ? 'Fedora · RHEL · Nobara · openSUSE' : 'Fedora · RHEL · Nobara · openSUSE',
      file: 'quartz-browser-x86_64.rpm',
      scriptName: 'build-rpm.sh',
      script: kit.buildRpmSh,
    },
    {
      format: '.AppImage',
      distros: isAr ? 'باقي التوزيعات (Arch · Manjaro · Void · Alpine...)' : 'All other distros (Arch · Manjaro · Void · Alpine)',
      file: 'Quartz-Browser-x86_64.AppImage',
      scriptName: 'build-appimage.sh',
      script: kit.buildAppImageSh,
    },
  ];

  return (
    <section id="github-page" className="py-24 md:py-32 bg-[#F8F9FA] dark:bg-[#0D1016] border-t border-black/[0.05] dark:border-white/[0.06]">
      <div className="max-w-[1040px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#1A73E8] dark:text-[#669DF6] mb-2.5">
              {isAr ? 'مستودع المشروع' : 'Open Source Repository'}
            </p>
            <h2
              className={`text-3xl md:text-[2.5rem] font-semibold leading-[1.2] text-[#1D1D1F] dark:text-[#F5F5F7] text-balance ${
                isAr ? '' : 'tracking-tight'
              }`}
            >
              {isAr ? 'مفتوح المصدر بالكامل على GitHub' : 'Open source and ready on GitHub'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-white dark:bg-[#1B1F2A] text-[#1D1D1F] dark:text-[#F5F5F7] border border-black/[0.08] dark:border-white/[0.12] hover:border-[#1A73E8] dark:hover:border-[#669DF6] transition-colors whitespace-nowrap"
            >
              <span dir="ltr">{GITHUB_REPO_SLUG}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>

            <button
              type="button"
              onClick={() => handleDownload('setup-quartz-github-repo.sh', kit.setupRepoSh)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-[#1A73E8] hover:bg-[#1558B0] dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isAr ? 'تحميل ملفات GitHub كاملة' : 'Download GitHub Repo Kit'}</span>
            </button>
          </div>
        </div>

        {/* Single Clean Sheet */}
        <div className="rounded-[32px] bg-white dark:bg-[#13161D] border border-black/[0.06] dark:border-white/[0.09] shadow-[0_24px_60px_-28px_rgba(15,23,42,0.10)] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] overflow-hidden">
          <div className="p-7 md:p-11">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-[16px] bg-gradient-to-br from-[#2B8CFF] via-[#1A73E8] to-[#0B57D0] flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(26,115,232,0.45)] shrink-0">
                  <svg viewBox="0 0 128 128" className="w-7 h-7" aria-hidden="true">
                    <circle cx="64" cy="64" r="34" fill="none" stroke="#FFFFFF" strokeWidth="12" />
                    <path d="M68 68 L94 94" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="text-lg font-bold text-[#1D1D1F] dark:text-[#F5F5F7] hover:underline block"
                  >
                    github.com/alyoxx/quartz
                  </a>
                  <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                    {isAr
                      ? 'صفحة مشروع متكاملة مع بناء تلقائي لـ .deb و .rpm و .AppImage'
                      : 'Complete project page with automated .deb, .rpm, and .AppImage releases'}
                  </p>
                </div>
              </div>

              <a
                href={GITHUB_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] hover:underline whitespace-nowrap shrink-0"
              >
                {isAr ? 'الإصدارات ←' : 'View Releases →'}
              </a>
            </div>

            {/* Clean Hairline List of Packages (No nested boxes) */}
            <div className="divide-y divide-black/6 dark:divide-white/8">
              {packageRows.map((row) => (
                <div
                  key={row.format}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span dir="ltr" className="font-mono text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {row.format}
                      </span>
                      <span className="text-sm text-[#5F6368] dark:text-[#A1A1A6]">
                        {row.distros}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span dir="ltr" className="font-mono text-xs text-[#86868B] hidden md:inline">
                      {row.file}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownload(row.scriptName, row.script)}
                      className="text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] hover:underline whitespace-nowrap"
                    >
                      {isAr ? `تحميل ${row.scriptName}` : `Download ${row.scriptName}`}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Quiet Action Bar */}
            <div className="pt-6 mt-2 border-t border-black/6 dark:border-white/8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                <button
                  type="button"
                  onClick={() => handleCopy(GITHUB_INSTALL_COMMAND, 'gh-cmd')}
                  className="inline-flex items-center gap-1.5 font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#1A73E8]"
                >
                  {copiedKey === 'gh-cmd' ? (
                    <Check className="w-3.5 h-3.5 text-[#30D158]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedKey === 'gh-cmd'
                      ? isAr
                        ? 'تم نسخ أمر GitHub'
                        : 'Copied GitHub Command'
                      : isAr
                        ? 'نسخ أمر التثبيت من GitHub'
                        : 'Copy GitHub Install Command'}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowFiles((s) => !s)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] hover:underline whitespace-nowrap"
              >
                <FileCode2 className="w-4 h-4" />
                <span>
                  {showFiles
                    ? isAr
                      ? 'إخفاء ملفات GitHub'
                      : 'Hide GitHub Files'
                    : isAr
                      ? 'معاينة ونسخ README.md وملفات البناء'
                      : 'Inspect README.md & Build Files'}
                </span>
              </button>
            </div>

            {showFiles ? (
              <div className="mt-6 rounded-2xl overflow-hidden border border-black/10 dark:border-white/12 bg-[#16181D] text-[#F5F5F7]">
                <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#1C1F26]">
                  <div dir="ltr" className="flex items-center gap-1.5 overflow-x-auto">
                    {fileEntries.map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveKey(tab.key)}
                        className={`px-3 py-1 rounded-lg font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
                          activeKey === tab.key
                            ? 'bg-white/15 text-white'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleDownload(activeEntry.filename, activeEntry.content)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/15 text-white transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تحميل' : 'Download'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(activeEntry.content, 'repo-file')}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-[#1A73E8] hover:bg-[#1558B0] text-white transition-colors whitespace-nowrap"
                    >
                      {copiedKey === 'repo-file' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copiedKey === 'repo-file'
                          ? isAr
                            ? 'تم النسخ'
                            : 'Copied'
                          : isAr
                            ? 'نسخ'
                            : 'Copy'}
                      </span>
                    </button>
                  </div>
                </div>

                <pre
                  dir="ltr"
                  className="p-5 text-xs leading-6 font-mono text-[#E5E5EA] overflow-x-auto max-h-[420px] overflow-y-auto"
                >
                  <code>{activeEntry.content}</code>
                </pre>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};
