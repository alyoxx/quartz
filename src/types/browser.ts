export type Locale = 'ar' | 'en';

export type WorkspaceId = 'personal' | 'work' | 'dev';

export type AccentPreset = 'blue' | 'emerald' | 'amber' | 'rose' | 'graphite';

export type EngineId =
  | 'meta'
  | 'duckduckgo'
  | 'google'
  | 'brave'
  | 'startpage'
  | 'kagi'
  | 'searxng'
  | 'wikipedia'
  | 'github'
  | 'archwiki';

export interface SearchEngine {
  id: EngineId;
  name: string;
  bang: string;
  urlTemplate: string;
  category: 'meta' | 'privacy' | 'general' | 'developer';
  privacyLabelAr: string;
  privacyLabelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  avgLatencyMs: number;
  enabled: boolean;
}

export interface SearchResultItem {
  id: string;
  source: string;
  title: string;
  url: string;
  snippet: string;
  meta?: string;
}

export type TabKind = 'newtab' | 'search' | 'article' | 'webpage';

export interface TabSnapshot {
  kind: TabKind;
  title: string;
  url: string;
  engineId: EngineId;
  query?: string;
  articleId?: string;
  results?: SearchResultItem[];
  searchLatencyMs?: number;
}

export interface BrowserTab {
  id: string;
  workspace: WorkspaceId;
  title: string;
  url: string;
  kind: TabKind;
  engineId: EngineId;
  query?: string;
  articleId?: string;
  activeRamMb: number;
  frozen: boolean;
  pinned?: boolean;
  lastActiveAt: number;
  results?: SearchResultItem[];
  searchLatencyMs?: number;
  isLoading?: boolean;
  historyBack?: TabSnapshot[];
  historyForward?: TabSnapshot[];
}

export interface BookmarkItem {
  id: string;
  title: string;
  url: string;
  kind: TabKind;
  query?: string;
  engineId: EngineId;
  articleId?: string;
  createdAt: number;
}

export interface HistoryEntry {
  id: string;
  title: string;
  url: string;
  kind: TabKind;
  query?: string;
  engineId: EngineId;
  articleId?: string;
  visitedAt: number;
}

export interface MicroExtensionsConfig {
  cookieKiller: boolean;
  forceDarkWeb: boolean;
  rocketZeroJs: boolean;
}

export interface MemoryConfig {
  processModel: 'shared' | 'per-site';
  allocator: 'mimalloc' | 'jemalloc' | 'glibc';
  sleepSeconds: 15 | 60 | 300;
  adShield: boolean;
  waylandZeroCopy: boolean;
  disableWebGL: boolean;
  cacheLimitMb: number;
  accentPreset: AccentPreset;
  extensions: MicroExtensionsConfig;
}

export interface ReaderArticle {
  id: string;
  domain: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  bodyAr: string[];
  bodyEn: string[];
  ramWithShieldMb: number;
  ramWithoutShieldMb: number;
  blockedTrackers: number;
}
