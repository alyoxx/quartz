import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  Home,
  Moon,
  Plus,
  RotateCw,
  Search,
  ShieldCheck,
  ShieldOff,
  Star,
  Sun,
  X,
} from 'lucide-react';
import { EngineId, Locale, SearchEngine, SearchResultItem } from '../types/browser';

interface CleanBrowserShowcaseProps {
  locale: Locale;
  engines: SearchEngine[];
  defaultEngineId: EngineId;
  onSelectDefaultEngine: (id: EngineId) => void;
}

interface BrowserTab {
  id: string;
  title: string;
  kind: 'start' | 'search';
  query?: string;
  url?: string;
  engineId: EngineId;
  isPrivate?: boolean;
  loading?: boolean;
  results?: SearchResultItem[];
}

interface BookmarkItem {
  title: string;
  query: string;
  url: string;
}

const BACKDROP_URL = '/src/assets/images/quartz_tab_backdrop_1796778202949.jpg';

const FAVORITES: Array<{ name: string; letter: string; query: string; url: string }> = [
  { name: 'GitHub', letter: 'G', query: 'alyoxx quartz github', url: 'https://github.com/alyoxx/quartz' },
  { name: 'DuckDuckGo', letter: 'D', query: 'DuckDuckGo privacy search', url: 'https://duckduckgo.com' },
  { name: 'ArchWiki', letter: 'A', query: 'Wayland Linux ArchWiki', url: 'https://wiki.archlinux.org' },
  { name: 'Wikipedia', letter: 'W', query: 'Linux desktop environment', url: 'https://en.wikipedia.org' },
  { name: 'Proton', letter: 'P', query: 'Proton privacy ecosystem', url: 'https://proton.me' },
  { name: 'Wayland', letter: 'Y', query: 'Wayland compositor GTK4', url: 'https://wayland.freedesktop.org' },
];

export const CleanBrowserShowcase: React.FC<CleanBrowserShowcaseProps> = ({
  locale,
  engines,
  defaultEngineId,
  onSelectDefaultEngine,
}) => {
  const isAr = locale === 'ar';
  const quickEngines = useMemo(
    () => engines.filter((e) => ['meta', 'duckduckgo', 'google', 'brave', 'github'].includes(e.id)),
    [engines]
  );

  const [browserDark, setBrowserDark] = useState<boolean>(false);
  const [shieldActive, setShieldActive] = useState<boolean>(true);
  const [showEngineMenu, setShowEngineMenu] = useState<boolean>(false);
  const [showBookmarks, setShowBookmarks] = useState<boolean>(false);
  const [showFindBar, setShowFindBar] = useState<boolean>(false);
  const [findQuery, setFindQuery] = useState<string>('');
  const [backdropErr, setBackdropErr] = useState<boolean>(false);

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([
    { title: 'alyoxx/quartz — GitHub', query: 'alyoxx quartz', url: 'https://github.com/alyoxx/quartz' },
    { title: 'GTK4 & WebKitGTK 6.0', query: 'GTK4 WebKitGTK 6.0', url: 'https://gtk.org' },
  ]);

  const [tabs, setTabs] = useState<BrowserTab[]>([
    {
      id: 'home',
      title: isAr ? 'صفحة البداية' : 'Start Page',
      kind: 'start',
      engineId: defaultEngineId,
    },
    {
      id: 'linux',
      title: 'Wayland & GTK4',
      kind: 'search',
      query: 'Wayland & GTK4',
      url: 'https://duckduckgo.com/?q=Wayland+GTK4',
      engineId: 'duckduckgo',
      results: [
        {
          id: 's1',
          source: 'Wikipedia',
          title: 'Wayland (protocol)',
          url: 'https://en.wikipedia.org/wiki/Wayland_(protocol)',
          snippet: 'Modern display server protocol for Linux delivering smooth graphics and crisp frame pacing.',
        },
        {
          id: 's2',
          source: 'GTK.org',
          title: 'GTK 4 — Modern Linux UI Toolkit',
          url: 'https://www.gtk.org',
          snippet: 'Hardware-accelerated rendering with Vulkan/GL, smooth animations, and native Wayland support.',
        },
        {
          id: 's3',
          source: 'GitHub',
          title: 'alyoxx/quartz — Apple-Inspired Linux Browser',
          url: 'https://github.com/alyoxx/quartz',
          snippet: 'Ultra-light GTK4 & WebKitGTK 6.0 browser with frosted Apple styling and native .deb/.rpm/.AppImage packages.',
        },
      ],
    },
  ]);

  const [activeId, setActiveId] = useState<string>('home');
  const [inputVal, setInputVal] = useState<string>('');

  const activeTab = tabs.find((t) => t.id === activeId) || tabs[0];
  const activeEngine =
    quickEngines.find((e) => e.id === (activeTab?.engineId || defaultEngineId)) ||
    quickEngines[0] ||
    engines[0];

  const isBookmarked =
    activeTab.kind === 'search' &&
    bookmarks.some((b) => b.title === activeTab.title || b.query === activeTab.query);

  const handleSearch = async (raw: string, forcedEngine?: EngineId) => {
    const q = raw.trim();
    if (!q) return;
    const engId = forcedEngine || activeTab.engineId || defaultEngineId;
    const targetId = activeTab.id;
    const fakeUrl = `https://${engId === 'google' ? 'google.com' : engId === 'brave' ? 'search.brave.com' : 'duckduckgo.com'}/?q=${encodeURIComponent(q)}`;

    setShowEngineMenu(false);
    setShowBookmarks(false);
    setInputVal(fakeUrl);

    setTabs((prev) =>
      prev.map((t) =>
        t.id === targetId
          ? { ...t, kind: 'search', title: q, query: q, url: fakeUrl, engineId: engId, loading: true }
          : t
      )
    );

    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(q)}&engine=${encodeURIComponent(engId)}&lang=${locale}`
      );
      const data = res.ok ? ((await res.json()) as { results: SearchResultItem[] }) : { results: [] };
      setTabs((prev) =>
        prev.map((t) =>
          t.id === targetId ? { ...t, loading: false, results: data.results } : t
        )
      );
    } catch {
      setTabs((prev) =>
        prev.map((t) => (t.id === targetId ? { ...t, loading: false, results: [] } : t))
      );
    }
  };

  const openNewTab = (isPrivate = false) => {
    const id = `tab-${Date.now()}`;
    setTabs((prev) => [
      ...prev.slice(0, 4),
      {
        id,
        title: isPrivate ? (isAr ? 'تبويب خاص' : 'Private Tab') : isAr ? 'صفحة البداية' : 'Start Page',
        kind: 'start',
        engineId: defaultEngineId,
        isPrivate,
      },
    ]);
    setActiveId(id);
    setInputVal('');
  };

  const closeTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length <= 1) {
      setTabs([
        {
          id: activeTab.id,
          title: activeTab.isPrivate ? (isAr ? 'تبويب خاص' : 'Private Tab') : isAr ? 'صفحة البداية' : 'Start Page',
          kind: 'start',
          engineId: defaultEngineId,
          isPrivate: activeTab.isPrivate,
        },
      ]);
      setInputVal('');
      return;
    }
    const remaining = tabs.filter((t) => t.id !== id);
    setTabs(remaining);
    if (activeId === id) {
      const next = remaining[remaining.length - 1];
      setActiveId(next.id);
      setInputVal(next.kind === 'search' ? next.url || next.query || '' : '');
    }
  };

  const goHome = () => {
    setTabs((prev) =>
      prev.map((t) =>
        t.id === activeTab.id
          ? {
              ...t,
              kind: 'start',
              title: t.isPrivate ? (isAr ? 'تبويب خاص' : 'Private Tab') : isAr ? 'صفحة البداية' : 'Start Page',
            }
          : t
      )
    );
    setInputVal('');
  };

  const toggleBookmarkCurrent = () => {
    if (activeTab.kind !== 'search') {
      setShowBookmarks((s) => !s);
      return;
    }
    if (isBookmarked) {
      setBookmarks((prev) => prev.filter((b) => b.title !== activeTab.title));
    } else {
      setBookmarks((prev) => [
        {
          title: activeTab.title,
          query: activeTab.query || activeTab.title,
          url: activeTab.url || 'https://duckduckgo.com',
        },
        ...prev.slice(0, 5),
      ]);
    }
  };

  const filteredResults = useMemo(() => {
    const list = activeTab.results || [];
    if (!showFindBar || !findQuery.trim()) return list;
    const needle = findQuery.toLowerCase();
    return list.filter(
      (r) =>
        r.title.toLowerCase().includes(needle) ||
        r.snippet.toLowerCase().includes(needle) ||
        r.source.toLowerCase().includes(needle)
    );
  }, [activeTab.results, showFindBar, findQuery]);

  return (
    <div
      className={`max-w-[1020px] mx-auto rounded-[28px] overflow-hidden border transition-colors duration-200 ${
        browserDark
          ? 'bg-[#0F131B] border-white/[0.12] text-[#F5F5F7] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]'
          : 'bg-white border-black/[0.08] text-[#1D1D1F] shadow-[0_32px_90px_-24px_rgba(15,23,42,0.16)]'
      }`}
    >
      {/* Unified Safari Top Toolbar */}
      <div
        dir="ltr"
        className={`relative px-4 py-2.5 border-b flex items-center justify-between gap-3 ${
          browserDark
            ? 'bg-[#161A23] border-white/[0.08]'
            : 'bg-[#F8F9FB] border-black/[0.06]'
        }`}
      >
        {/* Left Navigation Group */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 mr-2.5">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
          </div>

          <button
            type="button"
            onClick={goHome}
            aria-label="Back"
            className={`p-1.5 rounded-lg transition-colors ${
              browserDark ? 'hover:bg-white/10 text-[#A1A1A6]' : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Forward"
            className={`hidden sm:inline-flex p-1.5 rounded-lg opacity-45 ${
              browserDark ? 'text-[#A1A1A6]' : 'text-[#5F6368]'
            }`}
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => activeTab.query && handleSearch(activeTab.query)}
            aria-label="Reload"
            className={`p-1.5 rounded-lg transition-colors ${
              browserDark ? 'hover:bg-white/10 text-[#A1A1A6]' : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${activeTab.loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            type="button"
            onClick={goHome}
            aria-label="Home"
            className={`p-1.5 rounded-lg transition-colors ${
              browserDark ? 'hover:bg-white/10 text-[#A1A1A6]' : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Center Apple Capsule Smart Omnibox */}
        <div className="relative flex-1 max-w-[490px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(inputVal);
            }}
            className={`flex items-center gap-2 px-1.5 py-1 rounded-full border transition-all ${
              browserDark
                ? 'bg-[#1D2230] border-white/[0.08] focus-within:bg-[#11151E] focus-within:border-[#0A84FF]'
                : 'bg-[#EBEEF3] border-black/[0.05] focus-within:bg-white focus-within:border-[#0A84FF] focus-within:shadow-[0_0_0_3px_rgba(10,132,255,0.14)]'
            }`}
          >
            <button
              type="button"
              onClick={() => setShowEngineMenu((s) => !s)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors shrink-0 ${
                browserDark
                  ? 'bg-white/10 text-[#60A5FA] hover:bg-white/15'
                  : 'bg-white text-[#0071E3] shadow-2xs hover:bg-[#F5F8FF]'
              }`}
            >
              {activeEngine.name}
            </button>

            <input
              dir={isAr ? 'rtl' : 'ltr'}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={isAr ? 'ابحث أو اكتب اسم الموقع...' : 'Search or enter website name'}
              className={`w-full bg-transparent text-xs focus:outline-none ${
                browserDark ? 'text-[#F5F5F7] placeholder:text-[#8E8E93]' : 'text-[#1D1D1F] placeholder:text-[#6E6E73]'
              }`}
            />

            <button
              type="button"
              onClick={() => setShieldActive((s) => !s)}
              title={shieldActive ? 'Quartz Shield Active' : 'Shield Paused'}
              className={`p-1 rounded-full transition-colors shrink-0 ${
                shieldActive
                  ? 'text-[#30D158] hover:bg-[#30D158]/10'
                  : 'text-[#8E8E93] hover:bg-black/5'
              }`}
            >
              {shieldActive ? <ShieldCheck className="w-4 h-4" /> : <ShieldOff className="w-4 h-4" />}
            </button>
          </form>

          {showEngineMenu ? (
            <div
              className={`absolute left-0 top-11 z-30 w-52 rounded-2xl p-1.5 border shadow-xl ${
                browserDark ? 'bg-[#181C26] border-white/10' : 'bg-white border-black/10'
              }`}
            >
              {quickEngines.map((eng) => (
                <button
                  key={eng.id}
                  type="button"
                  onClick={() => {
                    onSelectDefaultEngine(eng.id);
                    setTabs((prev) =>
                      prev.map((t) => (t.id === activeTab.id ? { ...t, engineId: eng.id } : t))
                    );
                    setShowEngineMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                    activeEngine.id === eng.id
                      ? 'bg-[#0A84FF] text-white'
                      : browserDark
                        ? 'text-[#E5E5EA] hover:bg-white/8'
                        : 'text-[#1D1D1F] hover:bg-[#F2F4F7]'
                  }`}
                >
                  <span>{eng.name}</span>
                  <span className="font-mono text-[10px] opacity-75">{eng.bang}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right Toolbar Actions */}
        <div className="relative flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={toggleBookmarkCurrent}
            onContextMenu={(e) => {
              e.preventDefault();
              setShowBookmarks((s) => !s);
            }}
            aria-label="Bookmark"
            className={`p-1.5 rounded-lg transition-colors ${
              isBookmarked
                ? 'text-[#FF9F0A]'
                : browserDark
                  ? 'hover:bg-white/10 text-[#A1A1A6]'
                  : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <Star className={`w-4 h-4 ${isBookmarked ? 'fill-[#FF9F0A]' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setShowBookmarks((s) => !s)}
            className={`hidden md:inline-flex px-2 py-1 rounded-lg text-[11px] font-medium transition-colors ${
              browserDark ? 'hover:bg-white/10 text-[#A1A1A6]' : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            {isAr ? 'المفضلة' : 'Bookmarks'}
          </button>

          <button
            type="button"
            onClick={() => setShowFindBar((s) => !s)}
            aria-label="Find in page"
            className={`p-1.5 rounded-lg transition-colors ${
              showFindBar
                ? 'bg-[#0A84FF]/15 text-[#0A84FF]'
                : browserDark
                  ? 'hover:bg-white/10 text-[#A1A1A6]'
                  : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => openNewTab(true)}
            title={isAr ? 'تبويب خاص' : 'Private Tab'}
            className={`hidden sm:inline-flex px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
              browserDark
                ? 'text-[#BF5AF2] hover:bg-[#BF5AF2]/15'
                : 'text-[#8944AB] hover:bg-[#8944AB]/10'
            }`}
          >
            {isAr ? 'خاص' : 'Private'}
          </button>

          <button
            type="button"
            onClick={() => setBrowserDark((d) => !d)}
            aria-label="Browser Theme"
            className={`p-1.5 rounded-lg transition-colors ${
              browserDark ? 'hover:bg-white/10 text-[#FFD60A]' : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            {browserDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {showBookmarks ? (
            <div
              className={`absolute right-0 top-11 z-30 w-64 rounded-2xl p-2 border shadow-xl ${
                browserDark ? 'bg-[#181C26] border-white/10' : 'bg-white border-black/10'
              }`}
            >
              <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider opacity-55">
                {isAr ? 'الإشارات المرجعية' : 'Saved Bookmarks'}
              </div>
              {bookmarks.map((bm) => (
                <button
                  key={bm.title}
                  type="button"
                  onClick={() => handleSearch(bm.query)}
                  className={`w-full text-left px-2.5 py-2 rounded-xl text-xs truncate transition-colors ${
                    browserDark ? 'hover:bg-white/8 text-[#F5F5F7]' : 'hover:bg-[#F2F4F7] text-[#1D1D1F]'
                  }`}
                >
                  ★ {bm.title}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Floating Apple Pill Tab Bar (Replaces Classic Notebook Tabs) */}
      <div
        dir="ltr"
        className={`px-3.5 py-1.5 border-b flex items-center gap-1.5 overflow-x-auto ${
          browserDark
            ? 'bg-[#0F131B] border-white/[0.06]'
            : 'bg-[#F4F5F7] border-black/[0.06]'
        }`}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveId(tab.id);
                setInputVal(tab.kind === 'search' ? tab.url || tab.query || '' : '');
              }}
              className={`group flex items-center gap-2 px-3 py-1.5 rounded-[11px] text-xs font-medium transition-all max-w-[180px] shrink-0 ${
                isActive
                  ? browserDark
                    ? 'bg-[#232938] text-white shadow-sm ring-1 ring-white/10'
                    : 'bg-white text-[#1D1D1F] shadow-xs ring-1 ring-black/[0.04]'
                  : browserDark
                    ? 'bg-white/[0.04] text-[#9CA3AF] hover:bg-white/[0.08]'
                    : 'bg-black/[0.035] text-[#5F6368] hover:bg-black/[0.06]'
              } ${tab.isPrivate && isActive ? 'ring-1 ring-[#BF5AF2]/60' : ''}`}
            >
              {tab.isPrivate ? (
                <span className="w-2 h-2 rounded-full bg-[#BF5AF2] shrink-0" />
              ) : (
                <Globe className="w-3 h-3 opacity-60 shrink-0" />
              )}
              <span className="truncate">{tab.title}</span>
              <span
                role="button"
                tabIndex={-1}
                onClick={(e) => closeTab(tab.id, e)}
                className="opacity-45 group-hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5"
                aria-label="Close tab"
              >
                <X className="w-3 h-3" />
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => openNewTab(false)}
          aria-label={isAr ? 'تبويب جديد' : 'New Tab'}
          className={`p-1.5 rounded-lg transition-colors shrink-0 ${
            browserDark ? 'text-[#9CA3AF] hover:bg-white/10' : 'text-[#5F6368] hover:bg-black/5'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Ultra-Slim Loading Progress Bar */}
      {activeTab.loading ? (
        <div className="h-[2px] w-full bg-transparent overflow-hidden">
          <div className="h-full w-2/3 bg-gradient-to-r from-[#0A84FF] to-[#5AC8FA] animate-pulse" />
        </div>
      ) : null}

      {/* Slide-Down In-Page Find Bar */}
      {showFindBar ? (
        <div
          dir="ltr"
          className={`px-4 py-2 border-b flex items-center justify-between gap-3 ${
            browserDark ? 'bg-[#151922] border-white/[0.08]' : 'bg-white border-black/[0.06]'
          }`}
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={findQuery}
              onChange={(e) => setFindQuery(e.target.value)}
              placeholder={isAr ? 'بحث داخل الصفحة...' : 'Find in page...'}
              className={`px-3 py-1 rounded-full text-xs border focus:outline-none focus:border-[#0A84FF] ${
                browserDark
                  ? 'bg-[#0F131B] border-white/10 text-white'
                  : 'bg-[#F4F5F7] border-black/10 text-[#1D1D1F]'
              }`}
            />
            <ChevronUp className="w-4 h-4 opacity-50" />
            <ChevronDown className="w-4 h-4 opacity-50" />
          </div>
          <button
            type="button"
            onClick={() => {
              setShowFindBar(false);
              setFindQuery('');
            }}
            className="p-1 rounded-full opacity-60 hover:opacity-100"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : null}

      {/* Browser Viewport: Built-In Apple Start Page OR Live Results */}
      {activeTab.kind === 'start' ? (
        <div
          className={`relative min-h-[430px] md:min-h-[470px] flex flex-col items-center justify-center p-6 md:p-10 overflow-hidden ${
            browserDark ? 'bg-[#0B0E14]' : 'bg-[#F6F8FB]'
          }`}
        >
          {!backdropErr ? (
            <img
              src={BACKDROP_URL}
              alt={isAr ? 'خلفية متصفح Quartz' : 'Quartz browser wallpaper'}
              referrerPolicy="no-referrer"
              onError={() => setBackdropErr(true)}
              className={`absolute inset-0 w-full h-full object-cover pointer-events-none select-none ${
                browserDark ? 'opacity-20' : 'opacity-45'
              }`}
            />
          ) : null}
          <div
            className={`absolute inset-0 pointer-events-none ${
              browserDark
                ? 'bg-gradient-to-b from-[#0B0E14]/80 via-[#0B0E14]/70 to-[#0B0E14]/95'
                : 'bg-gradient-to-b from-white/70 via-white/55 to-[#EEF2F8]/95'
            }`}
          />

          <div className="relative z-10 w-full max-w-[650px] text-center">
            <div className="mx-auto mb-4 w-12 h-12 rounded-[14px] bg-gradient-to-br from-[#3495FF] via-[#0A84FF] to-[#0B57D0] flex items-center justify-center shadow-[0_14px_30px_-10px_rgba(10,132,255,0.5)]">
              <svg viewBox="0 0 128 128" className="w-6 h-6" aria-hidden="true">
                <circle cx="64" cy="64" r="32" fill="none" stroke="#FFFFFF" strokeWidth="12" />
                <path d="M68 68 L94 94" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
              </svg>
            </div>

            <h3 className="text-2xl font-bold mb-1">Quartz</h3>
            <p className={`text-xs mb-6 ${browserDark ? 'text-[#A1A1A6]' : 'text-[#5F6368]'}`}>
              {activeTab.isPrivate
                ? isAr
                  ? 'تبويب خاص · لا يتم حفظ السجل أو الكوكيز'
                  : 'Private Tab · History & cookies vanish on close'
                : shieldActive
                  ? isAr
                    ? 'درع الخصوصية نشط · محرك mimalloc فائق الخفة'
                    : 'Quartz Shield Active · mimalloc Ultra-Light Engine'
                  : isAr
                    ? 'محرك بحث موحد فائق السرعة'
                    : 'Fast Unified Multi-Engine Search'}
            </p>

            {/* Frosted Start Page Search Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSearch(inputVal);
              }}
              className={`flex items-center gap-2 p-1.5 rounded-full border shadow-[0_18px_45px_-16px_rgba(0,0,0,0.16)] mb-4 ${
                browserDark
                  ? 'bg-[#181D28]/90 border-white/12'
                  : 'bg-white/95 border-black/[0.08]'
              }`}
            >
              <Search className="w-4 h-4 opacity-50 mx-3 shrink-0" />
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={
                  isAr
                    ? `ابحث عبر ${activeEngine.name} أو أدخل رابطاً...`
                    : `Search ${activeEngine.name} or enter a website...`
                }
                className="w-full bg-transparent text-sm placeholder:opacity-60 focus:outline-none py-2"
              />
              <button
                type="submit"
                aria-label={isAr ? 'بحث' : 'Search'}
                className="p-2.5 rounded-full bg-[#0A84FF] hover:bg-[#0071E3] text-white transition-colors shrink-0"
              >
                {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            {/* Engine Switcher Chips */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mb-7">
              {quickEngines.map((eng) => {
                const selected = activeEngine.id === eng.id;
                return (
                  <button
                    key={eng.id}
                    type="button"
                    onClick={() => {
                      onSelectDefaultEngine(eng.id);
                      setTabs((prev) =>
                        prev.map((t) => (t.id === activeTab.id ? { ...t, engineId: eng.id } : t))
                      );
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#0A84FF] text-white'
                        : browserDark
                          ? 'bg-white/10 text-[#D1D1D6] hover:bg-white/15'
                          : 'bg-white/85 text-[#5F6368] hover:bg-white'
                    }`}
                  >
                    {eng.name}
                  </button>
                );
              })}
            </div>

            {/* Apple Start Page Quick Favorites Tiles */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {FAVORITES.map((fav) => (
                <button
                  key={fav.name}
                  type="button"
                  onClick={() => handleSearch(fav.query)}
                  className={`rounded-2xl p-3 border flex flex-col items-center gap-2 transition-transform hover:-translate-y-0.5 ${
                    browserDark
                      ? 'bg-white/[0.06] border-white/[0.08] hover:bg-white/[0.10]'
                      : 'bg-white/85 border-black/[0.06] hover:bg-white'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#0A84FF]/15 text-[#0A84FF] font-bold text-sm flex items-center justify-center">
                    {fav.letter}
                  </div>
                  <span className="text-[11px] font-medium truncate w-full">{fav.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`min-h-[430px] md:min-h-[470px] p-6 md:p-10 ${
            browserDark ? 'bg-[#0F131B]' : 'bg-white'
          }`}
        >
          <div className="max-w-2xl mx-auto">
            <div
              className={`flex items-center justify-between gap-4 pb-4 mb-6 border-b ${
                browserDark ? 'border-white/[0.08]' : 'border-black/[0.06]'
              }`}
            >
              <div className="text-xs opacity-65">
                {isAr ? `نتائج "${activeTab.query}"` : `Results for "${activeTab.query}"`}
              </div>
              <button
                type="button"
                onClick={goHome}
                className="text-xs font-medium text-[#0A84FF] hover:underline whitespace-nowrap"
              >
                {isAr ? 'صفحة البداية' : 'Start Page'}
              </button>
            </div>

            {activeTab.loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className={`h-16 rounded-2xl animate-pulse ${
                      browserDark ? 'bg-white/5' : 'bg-[#F1F3F4]'
                    }`}
                  />
                ))}
              </div>
            ) : filteredResults.length > 0 ? (
              <div
                className={`divide-y ${
                  browserDark ? 'divide-white/[0.08]' : 'divide-black/[0.06]'
                }`}
              >
                {filteredResults.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0">
                    <div className="text-xs opacity-60 mb-1">{item.source}</div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-[#0A84FF] hover:underline inline-flex items-center gap-1.5"
                    >
                      <span>{item.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                    <p
                      className={`text-sm mt-1 leading-relaxed ${
                        browserDark ? 'text-[#C7C7CC]' : 'text-[#5F6368]'
                      }`}
                    >
                      {item.snippet}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm opacity-60 text-center py-12">
                {isAr ? 'لا توجد نتائج مطابقة. جرّب كلمة أخرى.' : 'No matching results. Try another query.'}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
