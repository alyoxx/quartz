import React, { useState } from 'react';
import { Check, Search } from 'lucide-react';
import { EngineId, Locale, SearchEngine } from '../types/browser';

interface SearchEnginesSectionProps {
  locale: Locale;
  engines: SearchEngine[];
  defaultEngineId: EngineId;
  onToggleEngine: (id: EngineId) => void;
  onSelectDefaultEngine: (id: EngineId) => void;
}

export const SearchEnginesSection: React.FC<SearchEnginesSectionProps> = ({
  locale,
  engines,
  defaultEngineId,
  onToggleEngine,
  onSelectDefaultEngine,
}) => {
  const isAr = locale === 'ar';
  const [filter, setFilter] = useState<'all' | SearchEngine['category']>('all');
  const [bangTest, setBangTest] = useState<string>('!arch wayland compositor');

  const filteredEngines =
    filter === 'all' ? engines : engines.filter((e) => e.category === filter);

  const matchedEngine = engines.find((e) =>
    bangTest.trim().toLowerCase().startsWith(`${e.bang} `)
  );
  const resolvedQuery = matchedEngine
    ? bangTest.trim().slice(matchedEngine.bang.length + 1).trim()
    : bangTest.trim();
  const targetEngine =
    matchedEngine || engines.find((e) => e.id === defaultEngineId) || engines[0];
  const resolvedPreviewUrl = targetEngine.urlTemplate.replace(
    '{query}',
    encodeURIComponent(resolvedQuery || 'linux')
  );

  return (
    <section
      id="engines"
      className="py-16 md:py-20 border-t border-black/8 dark:border-white/8"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0071E3] dark:text-[#0A84FF] mb-2">
              {isAr ? '01. محركات البحث المتعددة' : '01. Multi-Engine Routing'}
            </p>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] text-balance">
              {isAr
                ? 'تبديل فوري بين محركات البحث من شريط واحد دون أي إضافات'
                : 'Switch across search engines natively from a single omnibox'}
            </h2>
          </div>

          {/* Interactive category filter buttons */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/[0.045] dark:bg-white/[0.06] self-start">
            {(
              [
                { id: 'all', labelAr: 'الكل', labelEn: 'All' },
                { id: 'meta', labelAr: 'ميتا', labelEn: 'Meta' },
                { id: 'privacy', labelAr: 'خصوصية', labelEn: 'Privacy' },
                { id: 'general', labelAr: 'عام', labelEn: 'General' },
                { id: 'developer', labelAr: 'مطورين', labelEn: 'Dev' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-[#F5F5F7] shadow-xs'
                    : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                {isAr ? tab.labelAr : tab.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Live !Bang Router Tester */}
        <div className="p-5 md:p-6 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#14161B] mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5">
              <label
                htmlFor="bang-tester"
                className="block text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-1.5"
              >
                {isAr
                  ? 'جرّب اختصار !bang المباشر (تُعالج محلياً في < 0.1ms):'
                  : 'Test live !bang parsing (resolved locally in < 0.1 ms):'}
              </label>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-black/10 dark:border-white/12 bg-[#F5F5F7] dark:bg-[#0D0F13]">
                <Search className="w-4 h-4 text-[#6E6E73] shrink-0" />
                <input
                  id="bang-tester"
                  dir="ltr"
                  type="text"
                  value={bangTest}
                  onChange={(e) => setBangTest(e.target.value)}
                  className="w-full bg-transparent font-mono text-xs text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-1">
                {isAr ? 'الوجهة المحولة تلقائياً:' : 'Resolved route target:'}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#1D1D1F] dark:text-[#F5F5F7] bg-[#F5F5F7] dark:bg-[#0D0F13] px-3 py-2.5 rounded-xl border border-black/8 dark:border-white/8 overflow-x-auto">
                <span className="font-semibold text-[#0071E3] dark:text-[#0A84FF] whitespace-nowrap shrink-0">
                  {targetEngine.name}
                </span>
                <span aria-hidden="true">→</span>
                <span dir="ltr" className="truncate">
                  {resolvedPreviewUrl}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Hairline Engine Grid (Zero pill clutter on static metadata) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEngines.map((engine) => {
            const isDefault = engine.id === defaultEngineId;
            return (
              <div
                key={engine.id}
                className={`p-5 rounded-2xl border transition-colors flex flex-col justify-between gap-4 ${
                  engine.enabled
                    ? 'bg-white dark:bg-[#14161B] border-black/8 dark:border-white/10'
                    : 'bg-neutral-100/70 dark:bg-[#101216] border-black/5 dark:border-white/5 opacity-70'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {engine.name}
                      </h3>
                      <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5 tabular-nums">
                        <span className="font-mono">{engine.bang}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{isAr ? engine.privacyLabelAr : engine.privacyLabelEn}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{engine.avgLatencyMs} ms</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleEngine(engine.id)}
                      aria-label={`Toggle ${engine.name}`}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        engine.enabled
                          ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                          : 'border border-black/15 dark:border-white/15 text-[#6E6E73] dark:text-[#A1A1A6]'
                      }`}
                    >
                      {engine.enabled
                        ? isAr
                          ? 'مفعل'
                          : 'Enabled'
                        : isAr
                          ? 'معطل'
                          : 'Off'}
                    </button>
                  </div>

                  <p className="text-sm text-[#424245] dark:text-[#C7C7CC] leading-relaxed">
                    {isAr ? engine.descriptionAr : engine.descriptionEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/6 dark:border-white/8 flex items-center justify-between">
                  <span className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                    {isDefault
                      ? isAr
                        ? 'المحرك الافتراضي للشريط'
                        : 'Default omnibox engine'
                      : isAr
                        ? 'متاح عبر الاختصار'
                        : 'Available via !bang'}
                  </span>
                  <button
                    type="button"
                    disabled={!engine.enabled || isDefault}
                    onClick={() => onSelectDefaultEngine(engine.id)}
                    className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                      isDefault
                        ? 'text-[#0071E3] dark:text-[#0A84FF]'
                        : engine.enabled
                          ? 'text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0071E3]'
                          : 'text-[#86868B] cursor-not-allowed'
                    }`}
                  >
                    {isDefault ? <Check className="w-3.5 h-3.5" /> : null}
                    <span>
                      {isDefault
                        ? isAr
                          ? 'افتراضي'
                          : 'Default'
                        : isAr
                          ? 'تعيين كافتراضي'
                          : 'Set Default'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
