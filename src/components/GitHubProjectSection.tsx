import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileCode2, FolderGit2, Package } from 'lucide-react';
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
    {
      key: 'workflow',
      label: 'release.yml',
      filename: 'release.yml',
      content: kit.releaseYml,
    },
    { key: 'deb', label: 'build-deb.sh', filename: 'build-deb.sh', content: kit.buildDebSh },
    { key: 'rpm', label: 'build-rpm.sh', filename: 'build-rpm.sh', content: kit.buildRpmSh },
    {
      key: 'appimage',
      label: 'build-appimage.sh',
      filename: 'build-appimage.sh',
      content: kit.buildAppImageSh,
    },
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
      // Clipboard unavailable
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

  return (
    <section
      id="github-page"
      className="py-16 md:py-24 border-t border-black/8 dark:border-white/8"
    >
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] mb-2">
              {isAr ? 'مفتوح المصدر · GitHub' : 'Open Source · GitHub'}
            </p>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] text-balance">
              {isAr
                ? 'صفحة المشروع وحزم التوزيع جاهزة على GitHub'
                : 'Ready-to-publish GitHub project page & release packages'}
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-[#5F6368] dark:text-[#A1A1A6]">
              {isAr
                ? 'كل ما تحتاجه لتقديم المشروع بشكل احترافي على github.com/alyoxx/quartz مع بناء تلقائي لحزم .deb و .rpm و .AppImage.'
                : 'Complete README, smart installer, and automated GitHub Actions builds for .deb, .rpm, and .AppImage.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-[#1D1D1F] hover:bg-[#333336] dark:bg-[#F5F5F7] dark:hover:bg-white text-white dark:text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0"
            >
              <FolderGit2 className="w-4 h-4" />
              <span>{GITHUB_REPO_SLUG}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" />
            </a>

            <button
              type="button"
              onClick={() => handleDownload('setup-quartz-github-repo.sh', kit.setupRepoSh)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-[#1A73E8] hover:bg-[#1558B0] dark:bg-[#0A84FF] dark:hover:bg-[#0071E3] text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>
                {isAr ? 'تحميل حزمة GitHub كاملة' : 'Download Full Repo Kit'}
              </span>
            </button>
          </div>
        </div>

        {/* Clean GitHub Repository Card Preview */}
        <div className="rounded-[28px] border border-black/8 dark:border-white/10 bg-white dark:bg-[#111318] overflow-hidden shadow-xs">
          {/* GitHub-like Top Bar */}
          <div
            dir="ltr"
            className="px-6 py-4 bg-[#F8F9FA] dark:bg-[#161920] border-b border-black/8 dark:border-white/8 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0A84FF] to-[#1A73E8] flex items-center justify-center text-white font-bold text-sm shrink-0">
                Q
              </div>
              <div className="min-w-0">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:underline truncate block"
                >
                  {GITHUB_REPO_SLUG}
                </a>
                <div className="text-xs text-[#5F6368] dark:text-[#A1A1A6]">
                  README.md · install.sh · .github/workflows/release.yml · packaging/
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={GITHUB_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-[#222631] border border-black/10 dark:border-white/10 text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#1A73E8] transition-colors whitespace-nowrap shrink-0"
              >
                <Package className="w-3.5 h-3.5 text-[#1A73E8] dark:text-[#0A84FF]" />
                <span>Releases (.deb · .rpm · .AppImage)</span>
              </a>
            </div>
          </div>

          {/* Rendered README Preview Body */}
          <div className="p-6 md:p-10">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <div className="w-16 h-16 mx-auto mb-4 rounded-[20px] bg-gradient-to-br from-[#0A84FF] to-[#1A73E8] flex items-center justify-center shadow-sm">
                <svg viewBox="0 0 128 128" className="w-10 h-10" aria-hidden="true">
                  <circle
                    cx="64"
                    cy="64"
                    r="34"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="11"
                  />
                  <path
                    d="M68 68 L94 94"
                    stroke="#FFFFFF"
                    strokeWidth="11"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                Quartz Browser
              </h3>
              <p className="mt-2 text-sm md:text-base text-[#5F6368] dark:text-[#A1A1A6]">
                {isAr
                  ? 'متصفح لينكس هادئ وخفيف بلمسة أبل وبساطة جوجل — يثبّت نفسه بالصيغة المناسبة لجهازك.'
                  : 'The quiet, ultra-light Linux browser crafted with Apple minimalism & Google clarity.'}
              </p>

              {/* Soft Install Command inside README Preview */}
              <div
                dir="ltr"
                className="mt-6 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#F1F3F4] dark:bg-[#0B0D12] border border-black/6 dark:border-white/8 text-left"
              >
                <code className="text-xs font-mono text-[#1D1D1F] dark:text-[#E5E5EA] truncate">
                  {GITHUB_INSTALL_COMMAND}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy(GITHUB_INSTALL_COMMAND, 'readme-cmd')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-[#1E222B] text-[#1A73E8] dark:text-[#0A84FF] border border-black/8 dark:border-white/10 hover:bg-[#E8F0FE] dark:hover:bg-[#0A84FF]/15 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'readme-cmd' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === 'readme-cmd' ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Clean Distro Package Routing Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="p-5 rounded-2xl bg-[#F8F9FA] dark:bg-[#161920] border border-black/6 dark:border-white/8 flex flex-col justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-[#A81D33] dark:text-[#FF6B81] mb-1">
                    Debian · Ubuntu · Mint · Pop!_OS
                  </div>
                  <div className="text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    quartz-browser_amd64.deb
                  </div>
                  <p className="text-xs text-[#5F6368] dark:text-[#A1A1A6] mt-1">
                    {isAr
                      ? 'يتم تنزيله وتثبيته تلقائياً على توزيعات ديبيان وأوبونتو.'
                      : 'Automatically selected and installed on Debian & Ubuntu systems.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownload('build-deb.sh', kit.buildDebSh)}
                  className="self-start text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] hover:underline whitespace-nowrap"
                >
                  {isAr ? 'تحميل ملف بناء .deb' : 'Download .deb builder'}
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F9FA] dark:bg-[#161920] border border-black/6 dark:border-white/8 flex flex-col justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-[#1A73E8] dark:text-[#60A5FA] mb-1">
                    Fedora · RHEL · Nobara · openSUSE
                  </div>
                  <div className="text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    quartz-browser-x86_64.rpm
                  </div>
                  <p className="text-xs text-[#5F6368] dark:text-[#A1A1A6] mt-1">
                    {isAr
                      ? 'يتم تنزيله وتثبيته تلقائياً على فيدورا وعائلتها.'
                      : 'Automatically selected and installed on Fedora & RPM distros.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownload('build-rpm.sh', kit.buildRpmSh)}
                  className="self-start text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] hover:underline whitespace-nowrap"
                >
                  {isAr ? 'تحميل ملف بناء .rpm' : 'Download .rpm builder'}
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8F9FA] dark:bg-[#161920] border border-black/6 dark:border-white/8 flex flex-col justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-[#1E8E3E] dark:text-[#34D399] mb-1">
                    {isAr ? 'باقي التوزيعات (Arch · Void · Alpine...)' : 'All Other Distros (Arch · Void · Alpine)'}
                  </div>
                  <div className="text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Quartz-Browser-x86_64.AppImage
                  </div>
                  <p className="text-xs text-[#5F6368] dark:text-[#A1A1A6] mt-1">
                    {isAr
                      ? 'إذا لم تكن التوزيعة ديبيان أو فيدورا، يتم تثبيت AppImage فوراً.'
                      : 'Fallback universal AppImage whenever distro is neither Debian nor Fedora.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownload('build-appimage.sh', kit.buildAppImageSh)}
                  className="self-start text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] hover:underline whitespace-nowrap"
                >
                  {isAr ? 'تحميل ملف بناء .AppImage' : 'Download .AppImage builder'}
                </button>
              </div>
            </div>

            {/* Toggle to inspect or copy GitHub Repository Files */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-black/8 dark:border-white/8">
              <span className="text-xs text-[#5F6368] dark:text-[#A1A1A6]">
                {isAr
                  ? 'ملفات المستودع الجاهزة للنشر (README + مثبت + GitHub Actions للـ deb و rpm و AppImage):'
                  : 'Ready-to-push repository files (README + installer + GitHub Actions release workflow):'}
              </span>
              <button
                type="button"
                onClick={() => setShowFiles((s) => !s)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A73E8] dark:text-[#0A84FF] hover:underline whitespace-nowrap"
              >
                <FileCode2 className="w-4 h-4" />
                <span>
                  {showFiles
                    ? isAr
                      ? 'إخفاء ملفات المستودع'
                      : 'Hide Repo Files'
                    : isAr
                      ? 'عرض ونسخ ملفات صفحة GitHub'
                      : 'View & Copy GitHub Repo Files'}
                </span>
              </button>
            </div>

            {showFiles ? (
              <div className="mt-5 rounded-2xl overflow-hidden border border-black/10 dark:border-white/12 bg-[#16181D] text-[#F5F5F7]">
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
