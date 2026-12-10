import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Columns2,
  Command,
  Cpu,
  Download,
  ExternalLink,
  FolderKanban,
  Globe,
  Home,
  Lock,
  Moon,
  PanelLeft,
  Pin,
  PinOff,
  Plus,
  Puzzle,
  RotateCw,
  Search,
  Settings,
  ShieldCheck,
  ShieldOff,
  Sparkles,
  Star,
  Sun,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { EngineId, Locale, SearchEngine, SearchResultItem } from '../types/browser';

interface CleanBrowserShowcaseProps {
  locale: Locale;
  engines: SearchEngine[];
  defaultEngineId: EngineId;
  onSelectDefaultEngine: (id: EngineId) => void;
}

type WorkspaceId = 'all' | 'personal' | 'work' | 'dev';
type TabKind = 'start' | 'search' | 'settings' | 'extensions';
type SettingsSection = 'appearance' | 'tabs' | 'performance' | 'privacy' | 'search';

interface BrowserTab {
  id: string;
  title: string;
  kind: TabKind;
  workspace: Exclude<WorkspaceId, 'all'>;
  pinned?: boolean;
  sleeping?: boolean;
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

interface ExtensionItem {
  id: string;
  name: string;
  nameAr: string;
  desc: string;
  descAr: string;
  version: string;
  enabled: boolean;
  kind: 'builtin' | 'custom';
  codeHint?: string;
}

const BACKDROP_URL = '/src/assets/images/quartz_tab_backdrop_1796778202949.jpg';

const FAVORITES: Array<{ name: string; letter: string; query: string; url: string; kind?: TabKind }> = [
  { name: 'GitHub', letter: 'G', query: 'alyoxx quartz github', url: 'https://github.com/alyoxx/quartz' },
  { name: 'ArchWiki', letter: 'A', query: 'Wayland Linux ArchWiki', url: 'https://wiki.archlinux.org' },
  { name: 'DuckDuckGo', letter: 'D', query: 'DuckDuckGo privacy search', url: 'https://duckduckgo.com' },
  { name: 'Wikipedia', letter: 'W', query: 'Linux desktop environment', url: 'https://en.wikipedia.org' },
  { name: 'Extensions', letter: 'E', query: 'quartz://extensions', url: 'quartz://extensions', kind: 'extensions' },
  { name: 'Settings', letter: 'S', query: 'quartz://settings', url: 'quartz://settings', kind: 'settings' },
];

const WORKSPACES: Array<{ id: WorkspaceId; labelAr: string; labelEn: string; dot: string }> = [
  { id: 'all', labelAr: 'الكل', labelEn: 'All', dot: '#8E8E93' },
  { id: 'personal', labelAr: 'الشخصي', labelEn: 'Personal', dot: '#0A84FF' },
  { id: 'work', labelAr: 'العمل', labelEn: 'Work', dot: '#30D158' },
  { id: 'dev', labelAr: 'التطوير', labelEn: 'Dev', dot: '#FF9F0A' },
];

function stripTrackingParams(rawUrl: string): string {
  return rawUrl
    .replace(/([?&])(utm_[^=&]+|fbclid|gclid|mc_cid|igshid)=[^&]*/gi, '$1')
    .replace(/[?&]+$/, '');
}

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

  // Core Browser Preferences (mirrors Chromium + Firefox + Apple Quartz GTK4 config)
  const [browserDark, setBrowserDark] = useState<boolean>(false);
  const [verticalTabs, setVerticalTabs] = useState<boolean>(true);
  const [showBookmarksBar, setShowBookmarksBar] = useState<boolean>(true);
  const [memorySaver, setMemorySaver] = useState<boolean>(true);
  const [sleepTimer, setSleepTimer] = useState<'30s' | '60s' | '180s' | 'never'>('60s');
  const [readerMode, setReaderMode] = useState<boolean>(false);
  const [splitView, setSplitView] = useState<boolean>(false);
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceId>('all');
  const [settingsSection, setSettingsSection] = useState<SettingsSection>('appearance');

  // Interactive Popovers & Overlays
  const [showEngineMenu, setShowEngineMenu] = useState<boolean>(false);
  const [showShieldMenu, setShowShieldMenu] = useState<boolean>(false);
  const [showExtMenu, setShowExtMenu] = useState<boolean>(false);
  const [showDownloadsMenu, setShowDownloadsMenu] = useState<boolean>(false);
  const [showFindBar, setShowFindBar] = useState<boolean>(false);
  const [showCommandPalette, setShowCommandPalette] = useState<boolean>(false);
  const [paletteQuery, setPaletteQuery] = useState<string>('');
  const [findQuery, setFindQuery] = useState<string>('');
  const [backdropErr, setBackdropErr] = useState<boolean>(false);

  // Extensions State (built-in + custom JS/CSS extensions)
  const [extensions, setExtensions] = useState<ExtensionItem[]>([
    {
      id: 'ublock-lite',
      name: 'uBlock Lite Shield',
      nameAr: 'درع حجب الإعلانات والتتبع',
      desc: 'Blocks ad networks, trackers & annoying cookie banners at WebKit engine level.',
      descAr: 'يحجب الإعلانات وأدوات التتبع ونوافذ الكوكيز المزعجة على مستوى المحرك.',
      version: '2.4',
      enabled: true,
      kind: 'builtin',
    },
    {
      id: 'clean-urls',
      name: 'Clean Tracking URLs',
      nameAr: 'تنظيف الروابط تلقائياً',
      desc: 'Strips utm_*, fbclid, gclid & referral trackers from every visited link.',
      descAr: 'يزيل معلمات التتبع مثل utm و fbclid من الروابط قبل تحميلها.',
      version: '1.3',
      enabled: true,
      kind: 'builtin',
    },
    {
      id: 'midnight-dark',
      name: 'Midnight Auto-Dark Web',
      nameAr: 'الوضع الداكن الذكي للمواقع',
      desc: 'Applies comfortable dark reading surfaces to bright web pages automatically.',
      descAr: 'يحول صفحات الويب الساطعة إلى مظهر داكن مريح للعين تلقائياً.',
      version: '1.1',
      enabled: false,
      kind: 'builtin',
    },
    {
      id: 'reader-pro',
      name: 'Apple Reader Typography',
      nameAr: 'نمط القراءة المريح',
      desc: 'Reflows articles into distraction-free editorial typography (Aa button).',
      descAr: 'يعيد تنسيق المقالات ونتائج البحث بخط مريح خالٍ من التشتيت.',
      version: '1.0',
      enabled: false,
      kind: 'builtin',
    },
  ]);

  const [newExtName, setNewExtName] = useState<string>('');
  const [newExtSnippet, setNewExtSnippet] = useState<string>('');

  const isShieldEnabled = extensions.find((e) => e.id === 'ublock-lite')?.enabled ?? true;
  const isCleanUrlsEnabled = extensions.find((e) => e.id === 'clean-urls')?.enabled ?? true;
  const isAutoDarkWeb = extensions.find((e) => e.id === 'midnight-dark')?.enabled ?? false;
  const isReaderExtEnabled = extensions.find((e) => e.id === 'reader-pro')?.enabled ?? false;
  const effectiveReader = readerMode || isReaderExtEnabled;
  const effectiveViewportDark = browserDark || isAutoDarkWeb;

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([
    { title: 'alyoxx/quartz', query: 'alyoxx quartz', url: 'https://github.com/alyoxx/quartz' },
    { title: 'GTK4 Docs', query: 'GTK4 WebKitGTK 6.0', url: 'https://gtk.org' },
    { title: 'ArchWiki', query: 'Wayland Linux ArchWiki', url: 'https://wiki.archlinux.org' },
    { title: 'Extensions', query: 'quartz://extensions', url: 'quartz://extensions' },
    { title: 'Settings', query: 'quartz://settings', url: 'quartz://settings' },
  ]);

  const [downloads] = useState<Array<{ name: string; size: string; status: string }>>([
    { name: 'quartz-browser_amd64.deb', size: '4.8 MB', status: isAr ? 'مكتمل' : 'Done' },
    { name: 'Quartz-Browser-x86_64.AppImage', size: '5.1 MB', status: isAr ? 'مكتمل' : 'Done' },
  ]);

  const [tabs, setTabs] = useState<BrowserTab[]>([
    {
      id: 'home',
      title: isAr ? 'صفحة البداية' : 'Start Page',
      kind: 'start',
      workspace: 'personal',
      pinned: true,
      engineId: defaultEngineId,
    },
    {
      id: 'linux',
      title: 'Wayland & GTK4',
      kind: 'search',
      workspace: 'dev',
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
          snippet: 'Ultra-light GTK4 & WebKitGTK 6.0 browser with extensions, vertical tabs & .deb/.rpm/.AppImage packages.',
        },
      ],
    },
    {
      id: 'sleeping-news',
      title: 'Linux Kernel 6.14',
      kind: 'search',
      workspace: 'work',
      sleeping: true,
      query: 'Linux Kernel 6.14',
      url: 'https://kernel.org',
      engineId: 'meta',
      results: [
        {
          id: 'k1',
          source: 'kernel.org',
          title: 'The Linux Kernel Archives',
          url: 'https://www.kernel.org',
          snippet: 'Mainline performance improvements, scheduler updates, and low-latency power savings.',
        },
      ],
    },
    {
      id: 'ext-tab',
      title: isAr ? 'الإضافات' : 'Extensions',
      kind: 'extensions',
      workspace: 'dev',
      url: 'quartz://extensions',
      engineId: defaultEngineId,
    },
  ]);

  const [activeId, setActiveId] = useState<string>('home');
  const [secondaryId, setSecondaryId] = useState<string>('ext-tab');
  const [inputVal, setInputVal] = useState<string>('');

  const activeTab = tabs.find((t) => t.id === activeId) || tabs[0];
  const secondaryTab = tabs.find((t) => t.id === secondaryId && t.id !== activeTab.id) || tabs.find((t) => t.id !== activeTab.id) || activeTab;

  const activeEngine =
    quickEngines.find((e) => e.id === (activeTab?.engineId || defaultEngineId)) ||
    quickEngines[0] ||
    engines[0];

  const isBookmarked =
    (activeTab.kind === 'search' || activeTab.kind === 'settings' || activeTab.kind === 'extensions') &&
    bookmarks.some((b) => b.title === activeTab.title || b.url === activeTab.url);

  const visibleTabs = useMemo(() => {
    const filtered =
      activeWorkspace === 'all'
        ? tabs
        : tabs.filter((t) => t.workspace === activeWorkspace || t.pinned);
    return [...filtered].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [tabs, activeWorkspace]);

  const sleepingCount = useMemo(() => tabs.filter((t) => t.sleeping && !t.pinned).length, [tabs]);
  const estimatedRamMb = useMemo(() => {
    const activeTabsCount = tabs.filter((t) => !t.sleeping).length;
    return 115 + activeTabsCount * 38;
  }, [tabs]);

  const closeAllPopovers = () => {
    setShowEngineMenu(false);
    setShowShieldMenu(false);
    setShowExtMenu(false);
    setShowDownloadsMenu(false);
  };

  const selectTab = (tab: BrowserTab) => {
    setTabs((prev) => prev.map((t) => (t.id === tab.id ? { ...t, sleeping: false } : t)));
    setActiveId(tab.id);
    setInputVal(tab.kind === 'start' ? '' : tab.url || tab.query || '');
    closeAllPopovers();
  };

  const openInternalPage = (kind: 'settings' | 'extensions', section?: SettingsSection) => {
    closeAllPopovers();
    if (section) setSettingsSection(section);
    const existing = tabs.find((t) => t.kind === kind);
    if (existing) {
      selectTab(existing);
      return;
    }
    const id = `${kind}-${Date.now()}`;
    const ws: Exclude<WorkspaceId, 'all'> =
      activeWorkspace === 'all' ? 'personal' : activeWorkspace;
    const newTab: BrowserTab = {
      id,
      title:
        kind === 'settings'
          ? isAr
            ? 'الإعدادات'
            : 'Settings'
          : isAr
            ? 'الإضافات'
            : 'Extensions',
      kind,
      workspace: ws,
      url: `quartz://${kind}`,
      engineId: defaultEngineId,
    };
    setTabs((prev) => [...prev.slice(0, 6), newTab]);
    setActiveId(id);
    setInputVal(`quartz://${kind}`);
  };

  const handleSearch = async (raw: string, forcedEngine?: EngineId) => {
    const q = raw.trim();
    if (!q) return;

    if (q === 'quartz://settings' || q === 'chrome://settings' || q === 'about:preferences') {
      openInternalPage('settings');
      return;
    }
    if (q === 'quartz://extensions' || q === 'chrome://extensions' || q === 'about:addons') {
      openInternalPage('extensions');
      return;
    }

    const engId = forcedEngine || activeTab.engineId || defaultEngineId;
    const targetId = activeTab.id;
    let targetUrl = `https://${
      engId === 'google' ? 'google.com' : engId === 'brave' ? 'search.brave.com' : 'duckduckgo.com'
    }/?q=${encodeURIComponent(q)}`;
    if (isCleanUrlsEnabled) {
      targetUrl = stripTrackingParams(targetUrl);
    }

    closeAllPopovers();
    setInputVal(targetUrl);

    setTabs((prev) =>
      prev.map((t) =>
        t.id === targetId
          ? {
              ...t,
              kind: 'search',
              title: q,
              query: q,
              url: targetUrl,
              engineId: engId,
              loading: true,
              sleeping: false,
            }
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
    const ws: Exclude<WorkspaceId, 'all'> =
      activeWorkspace === 'all' ? 'personal' : activeWorkspace;
    const created: BrowserTab = {
      id,
      title: isPrivate
        ? isAr
          ? 'تبويب خاص'
          : 'Private Tab'
        : isAr
          ? 'صفحة البداية'
          : 'Start Page',
      kind: 'start',
      workspace: ws,
      engineId: defaultEngineId,
      isPrivate,
    };
    setTabs((prev) => [...prev.slice(0, 6), created]);
    setActiveId(id);
    setInputVal('');
    closeAllPopovers();
  };

  const togglePinTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTabs((prev) =>
      prev.map((t) => (t.id === id ? { ...t, pinned: !t.pinned, sleeping: false } : t))
    );
  };

  const closeTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length <= 1) {
      setTabs([
        {
          id: activeTab.id,
          title: activeTab.isPrivate
            ? isAr
              ? 'تبويب خاص'
              : 'Private Tab'
            : isAr
              ? 'صفحة البداية'
              : 'Start Page',
          kind: 'start',
          workspace: activeTab.workspace,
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
      setInputVal(next.kind === 'start' ? '' : next.url || next.query || '');
    }
  };

  const goHome = () => {
    setTabs((prev) =>
      prev.map((t) =>
        t.id === activeTab.id
          ? {
              ...t,
              kind: 'start',
              title: t.isPrivate
                ? isAr
                  ? 'تبويب خاص'
                  : 'Private Tab'
                : isAr
                  ? 'صفحة البداية'
                  : 'Start Page',
              url: undefined,
            }
          : t
      )
    );
    setInputVal('');
  };

  const toggleBookmarkCurrent = () => {
    if (activeTab.kind === 'start') {
      setShowBookmarksBar((s) => !s);
      return;
    }
    if (isBookmarked) {
      setBookmarks((prev) => prev.filter((b) => b.title !== activeTab.title));
    } else {
      setBookmarks((prev) => [
        {
          title: activeTab.title,
          query: activeTab.query || activeTab.url || activeTab.title,
          url: activeTab.url || 'https://duckduckgo.com',
        },
        ...prev.slice(0, 6),
      ]);
    }
  };

  const toggleExtension = (id: string) => {
    setExtensions((prev) =>
      prev.map((ext) => (ext.id === id ? { ...ext, enabled: !ext.enabled } : ext))
    );
  };

  const handleAddCustomExtension = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newExtName.trim();
    const snippet = newExtSnippet.trim();
    if (!title || !snippet) return;
    setExtensions((prev) => [
      {
        id: `custom-${Date.now()}`,
        name: title,
        nameAr: title,
        desc: `Custom UserScript / CSS injected cleanly into pages.`,
        descAr: `إضافة مخصصة (UserScript / CSS) تُحقن بأمان في الصفحات.`,
        version: '1.0',
        enabled: true,
        kind: 'custom',
        codeHint: snippet,
      },
      ...prev,
    ]);
    setNewExtName('');
    setNewExtSnippet('');
  };

  const paletteActions = useMemo(() => {
    const items: Array<{ id: string; label: string; badge: string; run: () => void }> = [
      ...tabs.map((t) => ({
        id: `tab-${t.id}`,
        label: t.title,
        badge: isAr ? 'تبويب' : 'Tab',
        run: () => selectTab(t),
      })),
      {
        id: 'act-settings',
        label: isAr ? 'فتح إعدادات المتصفح (quartz://settings)' : 'Open Browser Settings (quartz://settings)',
        badge: isAr ? 'إجراء' : 'Action',
        run: () => openInternalPage('settings'),
      },
      {
        id: 'act-ext',
        label: isAr ? 'فتح مدير الإضافات (quartz://extensions)' : 'Open Extensions Hub (quartz://extensions)',
        badge: isAr ? 'إجراء' : 'Action',
        run: () => openInternalPage('extensions'),
      },
      {
        id: 'act-sidebar',
        label: verticalTabs
          ? isAr
            ? 'التبديل إلى التبويبات الأفقية'
            : 'Switch to Horizontal Capsule Tabs'
          : isAr
            ? 'التبديل إلى الشريط الجانبي الرأسي'
            : 'Switch to Vertical Tab Sidebar',
        badge: isAr ? 'تخطيط' : 'Layout',
        run: () => setVerticalTabs((v) => !v),
      },
      {
        id: 'act-split',
        label: isAr ? 'تبديل العرض المقسم (Split View)' : 'Toggle Split View',
        badge: isAr ? 'تخطيط' : 'Layout',
        run: () => setSplitView((s) => !s),
      },
      {
        id: 'act-private',
        label: isAr ? 'فتح تبويب خاص جديد' : 'Open New Private Tab',
        badge: isAr ? 'خصوصية' : 'Privacy',
        run: () => openNewTab(true),
      },
    ];
    if (!paletteQuery.trim()) return items.slice(0, 7);
    const q = paletteQuery.toLowerCase();
    return items.filter((item) => item.label.toLowerCase().includes(q)).slice(0, 7);
  }, [tabs, paletteQuery, verticalTabs, isAr]);

  const renderTabViewport = (tab: BrowserTab, compact = false) => {
    if (tab.kind === 'settings') {
      const navItems: Array<{ id: SettingsSection; labelAr: string; labelEn: string; icon: React.ReactNode }> = [
        { id: 'appearance', labelAr: 'المظهر والتصميم', labelEn: 'Appearance', icon: <Sparkles className="w-3.5 h-3.5" /> },
        { id: 'tabs', labelAr: 'نظام التبويبات', labelEn: 'Tab System', icon: <FolderKanban className="w-3.5 h-3.5" /> },
        { id: 'performance', labelAr: 'الأداء والذاكرة', labelEn: 'Memory Saver', icon: <Cpu className="w-3.5 h-3.5" /> },
        { id: 'privacy', labelAr: 'الخصوصية والدرع', labelEn: 'Privacy & Shield', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
        { id: 'search', labelAr: 'محركات البحث', labelEn: 'Search Engines', icon: <Search className="w-3.5 h-3.5" /> },
      ];

      return (
        <div
          className={`h-full min-h-[450px] p-5 md:p-7 overflow-y-auto ${
            effectiveViewportDark ? 'bg-[#0D1119] text-[#F5F5F7]' : 'bg-[#F8FAFC] text-[#1D1D1F]'
          }`}
        >
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-6">
            {/* Chromium-inspired Sidebar */}
            <div className="md:w-48 shrink-0 space-y-1">
              <div className="px-2.5 pb-2 text-[11px] font-bold uppercase tracking-wider opacity-55">
                quartz://settings
              </div>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSettingsSection(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                    settingsSection === item.id
                      ? 'bg-[#0A84FF] text-white shadow-xs'
                      : effectiveViewportDark
                        ? 'text-[#A1A1A6] hover:bg-white/[0.06]'
                        : 'text-[#4B5563] hover:bg-black/[0.04]'
                  }`}
                >
                  {item.icon}
                  <span className="truncate">{isAr ? item.labelAr : item.labelEn}</span>
                </button>
              ))}
            </div>

            {/* Settings Content */}
            <div
              className={`flex-1 rounded-2xl border p-5 space-y-4 ${
                effectiveViewportDark
                  ? 'bg-[#141925] border-white/[0.08]'
                  : 'bg-white border-black/[0.06] shadow-2xs'
              }`}
            >
              {settingsSection === 'appearance' ? (
                <>
                  <h4 className="text-sm font-bold">
                    {isAr ? 'المظهر والتخطيط العصري' : 'Appearance & Modern Layout'}
                  </h4>
                  <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold">{isAr ? 'الوضع الليلي للمتصفح' : 'Dark Browser Chrome'}</div>
                        <div className="text-[11px] opacity-65">{isAr ? 'واجهة داكنة متناغمة مع أبل سيكويا' : 'Apple Sequoia dark theme surface'}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setBrowserDark((d) => !d)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                          browserDark ? 'bg-[#0A84FF] text-white' : 'bg-black/[0.07] dark:bg-white/10'
                        }`}
                      >
                        {browserDark ? (isAr ? 'مُفعّل' : 'On') : isAr ? 'متوقف' : 'Off'}
                      </button>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold">{isAr ? 'الشريط الجانبي الرأسي للتبويبات' : 'Vertical Tab Sidebar (Arc/Firefox)'}</div>
                        <div className="text-[11px] opacity-65">{isAr ? 'نقل التبويبات ومساحات العمل إلى الجانب' : 'Dock tabs and workspaces to a sleek sidebar'}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setVerticalTabs((v) => !v)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                          verticalTabs ? 'bg-[#0A84FF] text-white' : 'bg-black/[0.07] dark:bg-white/10'
                        }`}
                      >
                        {verticalTabs ? (isAr ? 'رأسي' : 'Vertical') : isAr ? 'أفقي' : 'Capsule'}
                      </button>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold">{isAr ? 'شريط الإشارات المرجعية' : 'Always Show Bookmarks Bar'}</div>
                        <div className="text-[11px] opacity-65">{isAr ? 'وصول سريع للمواقع والصفحات الداخلية' : 'Quick strip below toolbar (Ctrl+Shift+B)'}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowBookmarksBar((b) => !b)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                          showBookmarksBar ? 'bg-[#0A84FF] text-white' : 'bg-black/[0.07] dark:bg-white/10'
                        }`}
                      >
                        {showBookmarksBar ? (isAr ? 'ظاهر' : 'Shown') : isAr ? 'مخفي' : 'Hidden'}
                      </button>
                    </div>
                  </div>
                </>
              ) : settingsSection === 'tabs' ? (
                <>
                  <h4 className="text-sm font-bold">
                    {isAr ? 'نظام التبويبات ومساحات العمل' : 'Tab Management & Workspaces'}
                  </h4>
                  <p className="text-xs opacity-70 leading-relaxed">
                    {isAr
                      ? 'قسّم تبويباتك بين الشخصي والعمل والتطوير، ثبّت التبويبات المهمة لمنع تجميدها، أو فعّل العرض المقسم لتصفح صفحتين معاً.'
                      : 'Organize tabs into Personal, Work & Dev workspaces, pin priority tabs to skip hibernation, or use Split View.'}
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSplitView((s) => !s)}
                      className={`p-3 rounded-xl border text-left transition-colors ${
                        splitView
                          ? 'border-[#0A84FF] bg-[#0A84FF]/10'
                          : effectiveViewportDark
                            ? 'border-white/10 hover:bg-white/5'
                            : 'border-black/10 hover:bg-black/[0.02]'
                      }`}
                    >
                      <div className="text-xs font-semibold mb-0.5">{isAr ? 'العرض المقسم' : 'Split View'}</div>
                      <div className="text-[11px] opacity-65">{splitView ? (isAr ? 'مُفعّل حالياً' : 'Currently Active') : isAr ? 'اضغط للتفعيل' : 'Click to enable'}</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCommandPalette(true)}
                      className={`p-3 rounded-xl border text-left transition-colors ${
                        effectiveViewportDark ? 'border-white/10 hover:bg-white/5' : 'border-black/10 hover:bg-black/[0.02]'
                      }`}
                    >
                      <div className="text-xs font-semibold mb-0.5">{isAr ? 'لوحة الأوامر ⌘K' : 'Command Palette ⌘K'}</div>
                      <div className="text-[11px] opacity-65">{isAr ? 'تنقّل سريع بين التبويبات' : 'Instant tab & action switcher'}</div>
                    </button>
                  </div>
                </>
              ) : settingsSection === 'performance' ? (
                <>
                  <h4 className="text-sm font-bold">
                    {isAr ? 'الأداء وحفظ الذاكرة (مستوحى من Chromium)' : 'Performance & Memory Saver'}
                  </h4>
                  <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold">{isAr ? 'تجميد التبويبات الخاملة تلقائياً' : 'Automatic Tab Hibernation'}</div>
                        <div className="text-[11px] opacity-65">{isAr ? 'يُبقي الذاكرة الإجمالية أقل من 250 ميجابايت' : 'Frees RAM on idle unpinned tabs via WebKit suspend'}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMemorySaver((m) => !m)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-semibold ${
                          memorySaver ? 'bg-[#30D158] text-white' : 'bg-black/10 dark:bg-white/10'
                        }`}
                      >
                        {memorySaver ? (isAr ? 'نشط' : 'Active') : isAr ? 'متوقف' : 'Off'}
                      </button>
                    </div>
                    <div className="py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs font-semibold">{isAr ? 'مؤقت إراحة التبويب' : 'Idle Sleep Timer'}</div>
                      <div className="flex items-center gap-1.5">
                        {(['30s', '60s', '180s', 'never'] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSleepTimer(t)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                              sleepTimer === t
                                ? 'bg-[#0A84FF] text-white'
                                : 'bg-black/[0.05] dark:bg-white/[0.08]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              ) : settingsSection === 'privacy' ? (
                <>
                  <h4 className="text-sm font-bold">
                    {isAr ? 'الخصوصية الصارمة (مستوحى من Firefox)' : 'Strict Privacy & Tracking Protection'}
                  </h4>
                  <div className="space-y-2.5">
                    {extensions
                      .filter((e) => e.id === 'ublock-lite' || e.id === 'clean-urls')
                      .map((ext) => (
                        <div
                          key={ext.id}
                          className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                            effectiveViewportDark ? 'border-white/10' : 'border-black/[0.07]'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-semibold">{isAr ? ext.nameAr : ext.name}</div>
                            <div className="text-[11px] opacity-65">{isAr ? ext.descAr : ext.desc}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleExtension(ext.id)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-semibold shrink-0 ${
                              ext.enabled ? 'bg-[#30D158] text-white' : 'bg-black/10 dark:bg-white/10'
                            }`}
                          >
                            {ext.enabled ? (isAr ? 'مُفعّل' : 'On') : isAr ? 'متوقف' : 'Off'}
                          </button>
                        </div>
                      ))}
                  </div>
                </>
              ) : (
                <>
                  <h4 className="text-sm font-bold">{isAr ? 'محرك البحث الافتراضي' : 'Default Search Engine'}</h4>
                  <div className="space-y-2">
                    {quickEngines.map((eng) => (
                      <button
                        key={eng.id}
                        type="button"
                        onClick={() => {
                          onSelectDefaultEngine(eng.id);
                          setTabs((prev) =>
                            prev.map((t) => (t.id === tab.id ? { ...t, engineId: eng.id } : t))
                          );
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between text-xs font-medium ${
                          activeEngine.id === eng.id
                            ? 'border-[#0A84FF] bg-[#0A84FF]/10 text-[#0A84FF]'
                            : effectiveViewportDark
                              ? 'border-white/10 hover:bg-white/5'
                              : 'border-black/10 hover:bg-black/[0.02]'
                        }`}
                      >
                        <span>{eng.name}</span>
                        <span className="font-mono text-[11px] opacity-65">{eng.bang}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (tab.kind === 'extensions') {
      return (
        <div
          className={`h-full min-h-[450px] p-5 md:p-7 overflow-y-auto ${
            effectiveViewportDark ? 'bg-[#0D1119] text-[#F5F5F7]' : 'bg-[#F8FAFC] text-[#1D1D1F]'
          }`}
        >
          <div className="max-w-3xl mx-auto space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono opacity-60">quartz://extensions</div>
                <h4 className="text-base font-bold">
                  {isAr ? 'مركز الإضافات الكامل و UserScripts' : 'Extensions Hub & Custom UserScripts'}
                </h4>
              </div>
              <span className="text-xs font-medium text-[#30D158]">
                {extensions.filter((e) => e.enabled).length} {isAr ? 'إضافات نشطة الآن' : 'Active Now'}
              </span>
            </div>

            <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-3`}>
              {extensions.map((ext) => (
                <div
                  key={ext.id}
                  className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 transition-colors ${
                    effectiveViewportDark
                      ? 'bg-[#141925] border-white/[0.08]'
                      : 'bg-white border-black/[0.06] shadow-2xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold">{isAr ? ext.nameAr : ext.name}</span>
                      <span className="text-[10px] font-mono opacity-55">v{ext.version}</span>
                    </div>
                    <p className="text-[11px] opacity-70 leading-relaxed">
                      {isAr ? ext.descAr : ext.desc}
                    </p>
                    {ext.codeHint ? (
                      <code className="block mt-2 p-2 rounded-lg bg-black/5 dark:bg-black/40 font-mono text-[10px] truncate">
                        {ext.codeHint}
                      </code>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] opacity-55 uppercase font-mono">
                      {ext.kind === 'custom' ? 'UserScript / CSS' : 'Native WebKit'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {ext.kind === 'custom' ? (
                        <button
                          type="button"
                          onClick={() =>
                            setExtensions((prev) => prev.filter((item) => item.id !== ext.id))
                          }
                          title={isAr ? 'حذف الإضافة' : 'Remove extension'}
                          className="p-1.5 rounded-full opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => toggleExtension(ext.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                          ext.enabled
                            ? 'bg-[#0A84FF] text-white'
                            : 'bg-black/[0.07] dark:bg-white/10 opacity-80'
                        }`}
                      >
                        {ext.enabled ? (isAr ? 'مُفعّلة' : 'Enabled') : isAr ? 'تفعيل' : 'Enable'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Custom JS / CSS Extension Form */}
            <form
              onSubmit={handleAddCustomExtension}
              className={`p-4 rounded-2xl border space-y-3 ${
                effectiveViewportDark
                  ? 'bg-[#141925] border-white/[0.08]'
                  : 'bg-white border-black/[0.06]'
              }`}
            >
              <div className="text-xs font-bold flex items-center gap-2">
                <Puzzle className="w-3.5 h-3.5 text-[#0A84FF]" />
                <span>
                  {isAr
                    ? 'أضف إضافة مخصصة (.js أو .css) — تحقن مباشرة في محرك المتصفح'
                    : 'Install Custom .js / .css Extension (~/.config/quartz-browser/extensions/)'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={newExtName}
                  onChange={(e) => setNewExtName(e.target.value)}
                  placeholder={isAr ? 'اسم الإضافة (مثلاً: Focus Font)' : 'Extension name'}
                  className={`px-3 py-2 rounded-xl text-xs border focus:outline-none focus:border-[#0A84FF] ${
                    effectiveViewportDark
                      ? 'bg-[#0D1119] border-white/10'
                      : 'bg-[#F4F6F9] border-black/10'
                  }`}
                />
                <input
                  type="text"
                  dir="ltr"
                  value={newExtSnippet}
                  onChange={(e) => setNewExtSnippet(e.target.value)}
                  placeholder="body { font-size: 18px; } // or JS"
                  className={`sm:col-span-2 px-3 py-2 rounded-xl font-mono text-xs border focus:outline-none focus:border-[#0A84FF] ${
                    effectiveViewportDark
                      ? 'bg-[#0D1119] border-white/10'
                      : 'bg-[#F4F6F9] border-black/10'
                  }`}
                />
              </div>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#0A84FF] hover:bg-[#0071E3] text-white transition-colors"
              >
                {isAr ? 'تثبيت وتفعيل الإضافة' : 'Install & Activate Extension'}
              </button>
            </form>
          </div>
        </div>
      );
    }

    if (tab.kind === 'start') {
      return (
        <div
          className={`relative h-full min-h-[450px] flex flex-col items-center justify-center p-6 md:p-9 overflow-hidden ${
            effectiveViewportDark ? 'bg-[#0B0E14] text-[#F5F5F7]' : 'bg-[#F6F8FB] text-[#1D1D1F]'
          }`}
        >
          {!backdropErr ? (
            <img
              src={BACKDROP_URL}
              alt={isAr ? 'خلفية متصفح Quartz' : 'Quartz browser wallpaper'}
              referrerPolicy="no-referrer"
              onError={() => setBackdropErr(true)}
              className={`absolute inset-0 w-full h-full object-cover pointer-events-none select-none ${
                effectiveViewportDark ? 'opacity-20' : 'opacity-45'
              }`}
            />
          ) : null}
          <div
            className={`absolute inset-0 pointer-events-none ${
              effectiveViewportDark
                ? 'bg-gradient-to-b from-[#0B0E14]/80 via-[#0B0E14]/70 to-[#0B0E14]/95'
                : 'bg-gradient-to-b from-white/70 via-white/55 to-[#EEF2F8]/95'
            }`}
          />

          <div className="relative z-10 w-full max-w-[620px] text-center">
            <div className="mx-auto mb-3.5 w-11 h-11 rounded-[14px] bg-gradient-to-br from-[#3495FF] via-[#0A84FF] to-[#0B57D0] flex items-center justify-center shadow-[0_14px_30px_-10px_rgba(10,132,255,0.5)]">
              <svg viewBox="0 0 128 128" className="w-6 h-6" aria-hidden="true">
                <circle cx="64" cy="64" r="32" fill="none" stroke="#FFFFFF" strokeWidth="12" />
                <path d="M68 68 L94 94" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
              </svg>
            </div>

            <h3 className="text-xl font-bold mb-1">Quartz Browser</h3>
            <p className={`text-xs mb-5 ${effectiveViewportDark ? 'text-[#A1A1A6]' : 'text-[#5F6368]'}`}>
              {tab.isPrivate
                ? isAr
                  ? 'تبويب خاص معزول · يمحو السجل والكوكيز فور الإغلاق'
                  : 'Private Isolated Tab · History & cookies vanish on close'
                : isAr
                  ? `الذاكرة المستخدمة: ~${estimatedRamMb} MB · ${sleepingCount} تبويب مُجمّد · ${extensions.filter((e) => e.enabled).length} إضافات نشطة`
                  : `Live RAM: ~${estimatedRamMb} MB · ${sleepingCount} sleeping tab · ${extensions.filter((e) => e.enabled).length} active extensions`}
            </p>

            {/* Start Page Search Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSearch(inputVal);
              }}
              className={`flex items-center gap-2 p-1.5 rounded-full border shadow-[0_18px_45px_-16px_rgba(0,0,0,0.16)] mb-4 ${
                effectiveViewportDark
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
                    ? `ابحث عبر ${activeEngine.name} أو اكتب quartz://settings...`
                    : `Search ${activeEngine.name} or type quartz://settings...`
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
            <div className="flex flex-wrap items-center justify-center gap-1.5 mb-6">
              {quickEngines.map((eng) => {
                const selected = activeEngine.id === eng.id;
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
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#0A84FF] text-white'
                        : effectiveViewportDark
                          ? 'bg-white/10 text-[#D1D1D6] hover:bg-white/15'
                          : 'bg-white/85 text-[#5F6368] hover:bg-white'
                    }`}
                  >
                    {eng.name}
                  </button>
                );
              })}
            </div>

            {/* Favorites + Quick Internal Pages */}
            <div className={`grid ${compact ? 'grid-cols-3' : 'grid-cols-3 sm:grid-cols-6'} gap-2.5`}>
              {FAVORITES.map((fav) => (
                <button
                  key={fav.name}
                  type="button"
                  onClick={() => {
                    if (fav.kind === 'settings') openInternalPage('settings');
                    else if (fav.kind === 'extensions') openInternalPage('extensions');
                    else handleSearch(fav.query);
                  }}
                  className={`rounded-2xl p-2.5 border flex flex-col items-center gap-1.5 transition-transform hover:-translate-y-0.5 ${
                    effectiveViewportDark
                      ? 'bg-white/[0.06] border-white/[0.08] hover:bg-white/[0.10]'
                      : 'bg-white/85 border-black/[0.06] hover:bg-white'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-[#0A84FF]/15 text-[#0A84FF] font-bold text-xs flex items-center justify-center">
                    {fav.letter}
                  </div>
                  <span className="text-[11px] font-medium truncate w-full">{fav.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Live Search Results Viewport (supports Reader Mode + Auto-Dark Web + Find Filter)
    const list = tab.results || [];
    const filtered =
      showFindBar && findQuery.trim()
        ? list.filter(
            (r) =>
              r.title.toLowerCase().includes(findQuery.toLowerCase()) ||
              r.snippet.toLowerCase().includes(findQuery.toLowerCase()) ||
              r.source.toLowerCase().includes(findQuery.toLowerCase())
          )
        : list;

    return (
      <div
        className={`h-full min-h-[450px] p-6 md:p-8 overflow-y-auto ${
          effectiveViewportDark ? 'bg-[#0F131B] text-[#F5F5F7]' : 'bg-white text-[#1D1D1F]'
        }`}
      >
        <div className={effectiveReader ? 'max-w-[600px] mx-auto font-serif' : 'max-w-2xl mx-auto'}>
          <div
            className={`flex items-center justify-between gap-4 pb-3.5 mb-5 border-b ${
              effectiveViewportDark ? 'border-white/[0.08]' : 'border-black/[0.06]'
            }`}
          >
            <div className="text-xs opacity-65">
              {effectiveReader
                ? isAr
                  ? `وضع القراءة · "${tab.query}"`
                  : `Reader Typography · "${tab.query}"`
                : isAr
                  ? `نتائج "${tab.query}"`
                  : `Results for "${tab.query}"`}
            </div>
            <button
              type="button"
              onClick={goHome}
              className="text-xs font-medium text-[#0A84FF] hover:underline whitespace-nowrap"
            >
              {isAr ? 'صفحة البداية' : 'Start Page'}
            </button>
          </div>

          {tab.loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={`h-16 rounded-2xl animate-pulse ${
                    effectiveViewportDark ? 'bg-white/5' : 'bg-[#F1F3F4]'
                  }`}
                />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div
              className={`divide-y ${
                effectiveViewportDark ? 'divide-white/[0.08]' : 'divide-black/[0.06]'
              }`}
            >
              {filtered.map((item) => (
                <div key={item.id} className="py-4 first:pt-0">
                  <div className="text-xs opacity-60 mb-1">{item.source}</div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-semibold text-[#0A84FF] hover:underline inline-flex items-center gap-1.5 ${
                      effectiveReader ? 'text-lg' : 'text-base'
                    }`}
                  >
                    <span>{item.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                  <p
                    className={`mt-1.5 leading-relaxed ${
                      effectiveReader ? 'text-[15px] leading-7' : 'text-sm'
                    } ${effectiveViewportDark ? 'text-[#C7C7CC]' : 'text-[#5F6368]'}`}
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
    );
  };

  return (
    <div
      className={`relative max-w-[1080px] mx-auto rounded-[28px] overflow-hidden border transition-colors duration-200 ${
        browserDark
          ? 'bg-[#0F131B] border-white/[0.12] text-[#F5F5F7] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]'
          : 'bg-white border-black/[0.08] text-[#1D1D1F] shadow-[0_32px_90px_-24px_rgba(15,23,42,0.16)]'
      }`}
    >
      {/* Unified Safari/Apple Top Toolbar */}
      <div
        dir="ltr"
        className={`relative px-3.5 py-2.5 border-b flex items-center justify-between gap-2.5 ${
          browserDark ? 'bg-[#161A23] border-white/[0.08]' : 'bg-[#F8F9FB] border-black/[0.06]'
        }`}
      >
        {/* Left Navigation & Sidebar Toggle */}
        <div className="flex items-center gap-1 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 mr-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
          </div>

          <button
            type="button"
            onClick={() => setVerticalTabs((v) => !v)}
            title={isAr ? 'تبديل الشريط الجانبي للتبويبات' : 'Toggle Vertical Tab Sidebar'}
            className={`p-1.5 rounded-lg transition-colors ${
              verticalTabs
                ? 'bg-[#0A84FF]/15 text-[#0A84FF]'
                : browserDark
                  ? 'hover:bg-white/10 text-[#A1A1A6]'
                  : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <PanelLeft className="w-4 h-4" />
          </button>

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
            className={`hidden sm:inline-flex p-1.5 rounded-lg transition-colors ${
              browserDark ? 'hover:bg-white/10 text-[#A1A1A6]' : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Center Apple Capsule Omnibox */}
        <div className="relative flex-1 max-w-[490px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(inputVal);
            }}
            className={`flex items-center gap-1.5 px-1.5 py-1 rounded-full border transition-all ${
              browserDark
                ? 'bg-[#1D2230] border-white/[0.08] focus-within:bg-[#11151E] focus-within:border-[#0A84FF]'
                : 'bg-[#EBEEF3] border-black/[0.05] focus-within:bg-white focus-within:border-[#0A84FF] focus-within:shadow-[0_0_0_3px_rgba(10,132,255,0.14)]'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                closeAllPopovers();
                setShowEngineMenu((s) => !s);
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors shrink-0 ${
                browserDark
                  ? 'bg-white/10 text-[#60A5FA] hover:bg-white/15'
                  : 'bg-white text-[#0071E3] shadow-2xs hover:bg-[#F5F8FF]'
              }`}
            >
              {activeEngine.name}
            </button>

            <Lock className="w-3 h-3 opacity-45 shrink-0 hidden sm:block" />

            <input
              dir={isAr ? 'rtl' : 'ltr'}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={
                isAr ? 'ابحث أو اكتب quartz://settings...' : 'Search or enter quartz://settings...'
              }
              className={`w-full bg-transparent text-xs focus:outline-none ${
                browserDark
                  ? 'text-[#F5F5F7] placeholder:text-[#8E8E93]'
                  : 'text-[#1D1D1F] placeholder:text-[#6E6E73]'
              }`}
            />

            <button
              type="button"
              onClick={() => setReaderMode((r) => !r)}
              title={isAr ? 'وضع القراءة (Aa)' : 'Reader Mode (Aa)'}
              className={`p-1 rounded-full transition-colors shrink-0 ${
                effectiveReader
                  ? 'bg-[#0A84FF] text-white'
                  : 'opacity-55 hover:opacity-100'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                closeAllPopovers();
                setShowShieldMenu((s) => !s);
              }}
              title={isShieldEnabled ? 'Quartz Shield Active' : 'Shield Paused'}
              className={`p-1 rounded-full transition-colors shrink-0 ${
                isShieldEnabled
                  ? 'text-[#30D158] hover:bg-[#30D158]/10'
                  : 'text-[#8E8E93] hover:bg-black/5'
              }`}
            >
              {isShieldEnabled ? <ShieldCheck className="w-4 h-4" /> : <ShieldOff className="w-4 h-4" />}
            </button>
          </form>

          {/* Engine Picker Popover */}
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

          {/* Privacy Shield Popover */}
          {showShieldMenu ? (
            <div
              dir={isAr ? 'rtl' : 'ltr'}
              className={`absolute right-0 top-11 z-30 w-64 rounded-2xl p-3 border shadow-xl space-y-2.5 ${
                browserDark ? 'bg-[#181C26] border-white/10' : 'bg-white border-black/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">{isAr ? 'درع Quartz للخصوصية' : 'Quartz Privacy Shield'}</span>
                <span className="text-[11px] font-mono text-[#30D158]">
                  {isShieldEnabled ? '24 blocked' : 'Paused'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => toggleExtension('ublock-lite')}
                className="w-full px-3 py-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-between text-xs"
              >
                <span>{isAr ? 'حجب الإعلانات والكوكيز' : 'Ad & Cookie Blocker'}</span>
                <span className="font-semibold text-[#0A84FF]">{isShieldEnabled ? 'ON' : 'OFF'}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleExtension('clean-urls')}
                className="w-full px-3 py-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-between text-xs"
              >
                <span>{isAr ? 'تنظيف روابط التتبع' : 'Strip Tracking URLs'}</span>
                <span className="font-semibold text-[#0A84FF]">{isCleanUrlsEnabled ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          ) : null}
        </div>

        {/* Right Toolbar Actions (Command Palette, Bookmarks, Split View, Extensions, Downloads, Settings) */}
        <div className="relative flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              closeAllPopovers();
              setShowCommandPalette(true);
            }}
            title={isAr ? 'لوحة الأوامر السريعة (⌘K)' : 'Command Palette (⌘K)'}
            className={`hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-colors ${
              browserDark ? 'hover:bg-white/10 text-[#A1A1A6]' : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <Command className="w-3.5 h-3.5" />
            <span className="font-mono text-[10px]">K</span>
          </button>

          <button
            type="button"
            onClick={toggleBookmarkCurrent}
            title={isAr ? 'حفظ في الإشارات' : 'Bookmark'}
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
            onClick={() => setSplitView((s) => !s)}
            title={isAr ? 'العرض المقسم (Split View)' : 'Toggle Split View'}
            className={`hidden md:inline-flex p-1.5 rounded-lg transition-colors ${
              splitView
                ? 'bg-[#0A84FF]/15 text-[#0A84FF]'
                : browserDark
                  ? 'hover:bg-white/10 text-[#A1A1A6]'
                  : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <Columns2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              closeAllPopovers();
              setShowExtMenu((s) => !s);
            }}
            title={isAr ? 'الإضافات' : 'Extensions'}
            className={`p-1.5 rounded-lg transition-colors ${
              showExtMenu || activeTab.kind === 'extensions'
                ? 'bg-[#0A84FF]/15 text-[#0A84FF]'
                : browserDark
                  ? 'hover:bg-white/10 text-[#A1A1A6]'
                  : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <Puzzle className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              closeAllPopovers();
              setShowDownloadsMenu((s) => !s);
            }}
            title={isAr ? 'التحميلات' : 'Downloads'}
            className={`hidden sm:inline-flex p-1.5 rounded-lg transition-colors ${
              browserDark ? 'hover:bg-white/10 text-[#A1A1A6]' : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setShowFindBar((s) => !s)}
            aria-label="Find in page"
            className={`hidden md:inline-flex p-1.5 rounded-lg transition-colors ${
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
            onClick={() => openInternalPage('settings')}
            title={isAr ? 'الإعدادات' : 'Settings'}
            className={`p-1.5 rounded-lg transition-colors ${
              activeTab.kind === 'settings'
                ? 'bg-[#0A84FF]/15 text-[#0A84FF]'
                : browserDark
                  ? 'hover:bg-white/10 text-[#A1A1A6]'
                  : 'hover:bg-black/5 text-[#5F6368]'
            }`}
          >
            <Settings className="w-4 h-4" />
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

          {/* Extensions Popover */}
          {showExtMenu ? (
            <div
              dir={isAr ? 'rtl' : 'ltr'}
              className={`absolute right-0 top-11 z-30 w-64 rounded-2xl p-2.5 border shadow-xl space-y-1.5 ${
                browserDark ? 'bg-[#181C26] border-white/10' : 'bg-white border-black/10'
              }`}
            >
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider opacity-55">
                {isAr ? 'الإضافات السريعة' : 'Active Extensions'}
              </div>
              {extensions.slice(0, 4).map((ext) => (
                <button
                  key={ext.id}
                  type="button"
                  onClick={() => toggleExtension(ext.id)}
                  className={`w-full px-2.5 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                    browserDark ? 'hover:bg-white/8' : 'hover:bg-[#F2F4F7]'
                  }`}
                >
                  <span className="truncate">{isAr ? ext.nameAr : ext.name}</span>
                  <span className={`font-semibold text-[11px] ${ext.enabled ? 'text-[#30D158]' : 'opacity-45'}`}>
                    {ext.enabled ? 'ON' : 'OFF'}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => openInternalPage('extensions')}
                className="w-full mt-1 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#0A84FF] bg-[#0A84FF]/10 hover:bg-[#0A84FF]/15 text-center"
              >
                {isAr ? 'إدارة الإضافات ←' : 'Manage All Extensions →'}
              </button>
            </div>
          ) : null}

          {/* Downloads Popover */}
          {showDownloadsMenu ? (
            <div
              dir={isAr ? 'rtl' : 'ltr'}
              className={`absolute right-0 top-11 z-30 w-64 rounded-2xl p-2.5 border shadow-xl space-y-1.5 ${
                browserDark ? 'bg-[#181C26] border-white/10' : 'bg-white border-black/10'
              }`}
            >
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider opacity-55">
                {isAr ? 'التحميلات (~/Downloads)' : 'Downloads (~/Downloads)'}
              </div>
              {downloads.map((d) => (
                <div
                  key={d.name}
                  className={`px-2.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 ${
                    browserDark ? 'bg-white/[0.04]' : 'bg-[#F4F6F9]'
                  }`}
                >
                  <span className="truncate font-mono text-[11px]">{d.name}</span>
                  <span className="text-[10px] text-[#30D158] shrink-0">{d.status}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Optional Chromium/Safari Bookmarks Bar */}
      {showBookmarksBar ? (
        <div
          dir="ltr"
          className={`px-3.5 py-1 border-b flex items-center gap-1.5 overflow-x-auto ${
            browserDark ? 'bg-[#121620] border-white/[0.06]' : 'bg-[#FAFAFC] border-black/[0.05]'
          }`}
        >
          {bookmarks.map((bm) => (
            <button
              key={bm.title}
              type="button"
              onClick={() => {
                if (bm.url === 'quartz://settings') openInternalPage('settings');
                else if (bm.url === 'quartz://extensions') openInternalPage('extensions');
                else handleSearch(bm.query);
              }}
              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                browserDark
                  ? 'text-[#B4B9C5] hover:bg-white/8 hover:text-white'
                  : 'text-[#5F6368] hover:bg-black/[0.05] hover:text-[#1D1D1F]'
              }`}
            >
              ★ {bm.title}
            </button>
          ))}
        </div>
      ) : null}

      {/* Horizontal Floating Capsule Tab Bar (when Vertical Sidebar is OFF) */}
      {!verticalTabs ? (
        <div
          dir="ltr"
          className={`px-3.5 py-1.5 border-b flex items-center gap-1.5 overflow-x-auto ${
            browserDark ? 'bg-[#0F131B] border-white/[0.06]' : 'bg-[#F4F5F7] border-black/[0.06]'
          }`}
        >
          {visibleTabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <div
                key={tab.id}
                onClick={() => selectTab(tab)}
                className={`group cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-[11px] text-xs font-medium transition-all max-w-[185px] shrink-0 ${
                  isActive
                    ? browserDark
                      ? 'bg-[#232938] text-white shadow-sm ring-1 ring-white/10'
                      : 'bg-white text-[#1D1D1F] shadow-xs ring-1 ring-black/[0.04]'
                    : browserDark
                      ? 'bg-white/[0.04] text-[#9CA3AF] hover:bg-white/[0.08]'
                      : 'bg-black/[0.035] text-[#5F6368] hover:bg-black/[0.06]'
                } ${tab.sleeping ? 'opacity-60' : ''} ${
                  tab.isPrivate && isActive ? 'ring-1 ring-[#BF5AF2]/60' : ''
                }`}
              >
                {tab.pinned ? (
                  <Pin className="w-3 h-3 text-[#0A84FF] shrink-0" />
                ) : tab.isPrivate ? (
                  <span className="w-2 h-2 rounded-full bg-[#BF5AF2] shrink-0" />
                ) : (
                  <Globe className="w-3 h-3 opacity-60 shrink-0" />
                )}
                <span className="truncate">{tab.title}</span>
                {!tab.pinned ? (
                  <button
                    type="button"
                    onClick={(e) => closeTab(tab.id, e)}
                    className="opacity-45 group-hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5"
                    aria-label="Close tab"
                  >
                    <X className="w-3 h-3" />
                  </button>
                ) : null}
              </div>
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
      ) : null}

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

      {/* Main Workspace Container: Optional Vertical Sidebar + Single/Split Viewport */}
      <div className="flex flex-col md:flex-row min-h-[450px]">
        {verticalTabs ? (
          <aside
            dir={isAr ? 'rtl' : 'ltr'}
            className={`md:w-[225px] shrink-0 border-b md:border-b-0 ${
              isAr ? 'md:border-l' : 'md:border-r'
            } p-2.5 flex flex-col justify-between gap-3 ${
              browserDark ? 'bg-[#111622] border-white/[0.08]' : 'bg-[#F4F6FA] border-black/[0.06]'
            }`}
          >
            <div className="space-y-2.5">
              {/* Workspace Filter Chips */}
              <div className="grid grid-cols-4 gap-1">
                {WORKSPACES.map((ws) => (
                  <button
                    key={ws.id}
                    type="button"
                    onClick={() => setActiveWorkspace(ws.id)}
                    className={`px-1.5 py-1 rounded-lg text-[10px] font-semibold transition-colors truncate ${
                      activeWorkspace === ws.id
                        ? 'bg-[#0A84FF] text-white'
                        : browserDark
                          ? 'text-[#A1A1A6] hover:bg-white/[0.06]'
                          : 'text-[#5F6368] hover:bg-black/[0.05]'
                    }`}
                  >
                    {isAr ? ws.labelAr : ws.labelEn}
                  </button>
                ))}
              </div>

              {/* Vertical Tabs List */}
              <div className="space-y-1">
                {visibleTabs.map((tab) => {
                  const isActive = tab.id === activeTab.id;
                  const wsDot = WORKSPACES.find((w) => w.id === tab.workspace)?.dot || '#0A84FF';
                  return (
                    <div
                      key={tab.id}
                      onClick={() => selectTab(tab)}
                      className={`group cursor-pointer px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-xs font-medium transition-all ${
                        isActive
                          ? browserDark
                            ? 'bg-[#232A3B] text-white shadow-xs ring-1 ring-white/10'
                            : 'bg-white text-[#1D1D1F] shadow-xs ring-1 ring-black/[0.04]'
                          : browserDark
                            ? 'text-[#A1A1A6] hover:bg-white/[0.05]'
                            : 'text-[#4B5563] hover:bg-black/[0.04]'
                      } ${tab.sleeping ? 'opacity-60' : ''}`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: tab.isPrivate ? '#BF5AF2' : wsDot }}
                        />
                        <span className="truncate">{tab.title}</span>
                      </div>

                      <div className="flex items-center gap-0.5 shrink-0">
                        {tab.sleeping ? (
                          <span className="text-[10px] opacity-60 px-1" title="Sleeping">
                            zzz
                          </span>
                        ) : null}
                        <button
                          type="button"
                          onClick={(e) => togglePinTab(tab.id, e)}
                          title={tab.pinned ? 'Unpin' : 'Pin'}
                          className={`p-0.5 rounded opacity-0 group-hover:opacity-100 ${
                            tab.pinned ? 'opacity-100 text-[#0A84FF]' : ''
                          }`}
                        >
                          {tab.pinned ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
                        </button>
                        {!tab.pinned ? (
                          <button
                            type="button"
                            onClick={(e) => closeTab(tab.id, e)}
                            className="p-0.5 rounded opacity-45 group-hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => openNewTab(false)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-medium flex items-center justify-center gap-1 transition-colors ${
                    browserDark
                      ? 'bg-white/[0.06] hover:bg-white/[0.1] text-[#E5E5EA]'
                      : 'bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F]'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تبويب' : 'New Tab'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => openNewTab(true)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-medium flex items-center justify-center gap-1 transition-colors ${
                    browserDark
                      ? 'bg-[#BF5AF2]/15 hover:bg-[#BF5AF2]/25 text-[#D896FF]'
                      : 'bg-[#8944AB]/10 hover:bg-[#8944AB]/15 text-[#8944AB]'
                  }`}
                >
                  <span>{isAr ? 'خاص' : 'Private'}</span>
                </button>
              </div>
            </div>

            {/* Clean Footer Telemetry inside Sidebar (Memory Saver Status) */}
            <div
              className={`px-2.5 py-2 rounded-xl border text-[11px] flex items-center justify-between ${
                browserDark ? 'bg-white/[0.03] border-white/[0.06]' : 'bg-white/80 border-black/[0.05]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Zap className="w-3 h-3 text-[#30D158]" />
                <span className="tabular-nums">~{estimatedRamMb} MB</span>
              </span>
              <span className="opacity-60">
                {memorySaver ? (isAr ? 'حفظ الذاكرة' : 'Saver ON') : isAr ? 'متوقف' : 'Off'}
              </span>
            </div>
          </aside>
        ) : null}

        {/* Active Viewport (+ Optional Split View Secondary Pane) */}
        <div className="flex-1 min-w-0 grid grid-cols-1 lg:grid-cols-1">
          {splitView ? (
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/10 dark:divide-white/10 h-full">
              <div className="min-w-0 h-full">{renderTabViewport(activeTab, true)}</div>
              <div className="min-w-0 h-full relative">
                <div
                  className={`px-3 py-1 text-[10px] font-semibold flex items-center justify-between border-b ${
                    browserDark
                      ? 'bg-[#141824] border-white/10 text-[#A1A1A6]'
                      : 'bg-[#F4F6F9] border-black/[0.06] text-[#5F6368]'
                  }`}
                >
                  <span>
                    {isAr ? 'العرض المقسم:' : 'Split Pane:'} {secondaryTab.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSplitView(false)}
                    className="hover:text-[#FF5F57]"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
                {renderTabViewport(secondaryTab, true)}
              </div>
            </div>
          ) : (
            renderTabViewport(activeTab, false)
          )}
        </div>
      </div>

      {/* Command Palette Overlay (Ctrl/Cmd + K) */}
      {showCommandPalette ? (
        <div
          onClick={() => setShowCommandPalette(false)}
          className="absolute inset-0 z-40 bg-black/35 backdrop-blur-xs flex items-start justify-center pt-16 px-4"
        >
          <div
            dir={isAr ? 'rtl' : 'ltr'}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden ${
              browserDark
                ? 'bg-[#171C28] border-white/15 text-white'
                : 'bg-white border-black/10 text-[#1D1D1F]'
            }`}
          >
            <div className="px-4 py-3 border-b border-black/[0.06] dark:border-white/[0.08] flex items-center gap-2.5">
              <Command className="w-4 h-4 text-[#0A84FF]" />
              <input
                type="text"
                autoFocus
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'اكتب اسم تبويب أو إجراء أو quartz://...'
                    : 'Type a tab, setting, extension, or action...'
                }
                className="w-full bg-transparent text-xs focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowCommandPalette(false)}
                className="text-[10px] opacity-60 hover:opacity-100"
              >
                ESC
              </button>
            </div>
            <div className="p-2 space-y-1 max-h-64 overflow-y-auto">
              {paletteActions.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => {
                    act.run();
                    setShowCommandPalette(false);
                    setPaletteQuery('');
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors ${
                    browserDark ? 'hover:bg-white/10' : 'hover:bg-[#F3F5F9]'
                  }`}
                >
                  <span className="truncate font-medium">{act.label}</span>
                  <span className="text-[10px] opacity-60 shrink-0">{act.badge}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
