import React, { useState } from 'react';
import { Cpu } from 'lucide-react';
import { Locale, MemoryConfig } from '../types/browser';
import { calculateProjectedRam } from '../utils/linuxCodeGenerator';

interface RamArchitectureSectionProps {
  locale: Locale;
  config: MemoryConfig;
  onChangeConfig: (next: MemoryConfig) => void;
}

const WORKSTATION_IMAGE = '/src/assets/images/quartz_linux_workstation_1796778202459.jpg';

export const RamArchitectureSection: React.FC<RamArchitectureSectionProps> = ({
  locale,
  config,
  onChangeConfig,
}) => {
  const isAr = locale === 'ar';
  const [imageError, setImageError] = useState(false);

  const projected = calculateProjectedRam(config, 10);

  const comparisons = [
    {
      name: isAr ? 'Quartz (بإعداداتك الحالية)' : 'Quartz (Your Config)',
      engine: 'WebKitGTK 6.0 + Rust',
      coldStart: `${projected.coldStartMs} ms`,
      idleRam: `${projected.idleMb} MB`,
      tenTabsRam: `${projected.tenTabsMb} MB`,
      binarySize: '4.8 MB',
      highlight: true,
    },
    {
      name: 'Firefox (Linux GTK)',
      engine: 'Gecko / SpiderMonkey',
      coldStart: '540 ms',
      idleRam: '215.0 MB',
      tenTabsRam: '890.0 MB',
      binarySize: '248 MB',
      highlight: false,
    },
    {
      name: 'Chromium / Chrome',
      engine: 'Blink + V8',
      coldStart: '680 ms',
      idleRam: '340.0 MB',
      tenTabsRam: '1,420.0 MB',
      binarySize: '360 MB',
      highlight: false,
    },
    {
      name: 'Electron-Based Browser',
      engine: 'Chromium + Node.js UI',
      coldStart: '1,150 ms',
      idleRam: '490.0 MB',
      tenTabsRam: '1,780.0 MB',
      binarySize: '410 MB',
      highlight: false,
    },
  ];

  return (
    <section
      id="memory"
      className="py-16 md:py-20 border-t border-black/8 dark:border-white/8"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#0071E3] dark:text-[#0A84FF] mb-2">
            {isAr ? '02. هندسة تقليص الرام والأداء الصاروخي' : '02. Ultra-Low Memory Architecture'}
          </p>
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] text-balance">
            {isAr
              ? 'اضبط سقف الذاكرة لمتصفحك وتابع التوفير الحقيقي بالأرقام'
              : 'Tune every memory knob and inspect real-time footprint'}
          </h2>
        </div>

        {/* 2-Column Balanced Split (Config Controls + Workstation Hardware Proof) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-10">
          <div className="lg:col-span-7 p-6 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#14161B] flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Process Model */}
              <div>
                <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
                  {isAr ? 'نموذج العمليات (Process Model)' : 'Web Process Isolation'}
                </div>
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F5F5F7] dark:bg-[#0D0F13]">
                  <button
                    type="button"
                    onClick={() => onChangeConfig({ ...config, processModel: 'shared' })}
                    className={`py-2 px-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      config.processModel === 'shared'
                        ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-white shadow-xs'
                        : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                    }`}
                  >
                    {isAr ? 'مشترك خفيف' : 'Shared Pool'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeConfig({ ...config, processModel: 'per-site' })}
                    className={`py-2 px-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      config.processModel === 'per-site'
                        ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-white shadow-xs'
                        : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                    }`}
                  >
                    {isAr ? 'عزل لكل موقع' : 'Per-Site'}
                  </button>
                </div>
              </div>

              {/* Memory Allocator */}
              <div>
                <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
                  {isAr ? 'موزّع الذاكرة (Allocator)' : 'Memory Allocator'}
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F5F5F7] dark:bg-[#0D0F13]">
                  {(['mimalloc', 'jemalloc', 'glibc'] as const).map((alloc) => (
                    <button
                      key={alloc}
                      type="button"
                      onClick={() => onChangeConfig({ ...config, allocator: alloc })}
                      className={`py-2 px-2 rounded-lg font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                        config.allocator === alloc
                          ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-white shadow-xs'
                          : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                      }`}
                    >
                      {alloc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Auto-Freeze Sleep Timer */}
              <div>
                <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
                  {isAr ? 'مؤقت تجميد التبويبات الخاملة' : 'Idle Tab Hibernation Timer'}
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F5F5F7] dark:bg-[#0D0F13]">
                  {([15, 60, 300] as const).map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => onChangeConfig({ ...config, sleepSeconds: sec })}
                      className={`py-2 px-2 rounded-lg font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                        config.sleepSeconds === sec
                          ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-white shadow-xs'
                          : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                      }`}
                    >
                      {sec < 60 ? `${sec}s` : `${sec / 60}m`}
                    </button>
                  ))}
                </div>
              </div>

              {/* WebKit Cache Limit */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2 tabular-nums">
                  <span>{isAr ? 'حد ذاكرة الكاش' : 'WebKit Cache Ceiling'}</span>
                  <span className="font-mono text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {config.cacheLimitMb} MB
                  </span>
                </div>
                <input
                  type="range"
                  min={32}
                  max={256}
                  step={32}
                  value={config.cacheLimitMb}
                  onChange={(e) =>
                    onChangeConfig({ ...config, cacheLimitMb: Number(e.target.value) })
                  }
                  className="w-full accent-[#0071E3] mt-2"
                />
              </div>
            </div>

            {/* Hardware & Shield Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-black/8 dark:border-white/8">
              <button
                type="button"
                onClick={() => onChangeConfig({ ...config, adShield: !config.adShield })}
                className={`p-3 rounded-xl border text-start transition-colors ${
                  config.adShield
                    ? 'border-[#0071E3]/50 bg-[#0071E3]/[0.06]'
                    : 'border-black/8 dark:border-white/10'
                }`}
              >
                <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {isAr ? 'حظر الإعلانات الأصلي' : 'Native Ad/JS Shield'}
                </div>
                <div className="text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                  {config.adShield ? (isAr ? 'مفعل (-42% رام)' : 'On (-42% RAM)') : isAr ? 'معطل' : 'Off'}
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  onChangeConfig({ ...config, waylandZeroCopy: !config.waylandZeroCopy })
                }
                className={`p-3 rounded-xl border text-start transition-colors ${
                  config.waylandZeroCopy
                    ? 'border-[#0071E3]/50 bg-[#0071E3]/[0.06]'
                    : 'border-black/8 dark:border-white/10'
                }`}
              >
                <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {isAr ? 'Wayland Zero-Copy' : 'Wayland Zero-Copy'}
                </div>
                <div className="text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                  {config.waylandZeroCopy
                    ? isAr
                      ? 'إقلاع أسرع بـ 47ms'
                      : '47ms faster launch'
                    : isAr
                      ? 'وضع X11 التقليدي'
                      : 'X11 fallback'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => onChangeConfig({ ...config, disableWebGL: !config.disableWebGL })}
                className={`p-3 rounded-xl border text-start transition-colors ${
                  config.disableWebGL
                    ? 'border-[#0071E3]/50 bg-[#0071E3]/[0.06]'
                    : 'border-black/8 dark:border-white/10'
                }`}
              >
                <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {isAr ? 'تعطيل WebGL الثقيل' : 'Trim WebGL Heap'}
                </div>
                <div className="text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                  {config.disableWebGL
                    ? isAr
                      ? 'توفير VRAM إضافي'
                      : 'Extra VRAM saved'
                    : isAr
                      ? 'WebGL مفعل'
                      : 'WebGL enabled'}
                </div>
              </button>
            </div>

            {/* Live Projected KPI Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/8 dark:border-white/8 tabular-nums">
              <div>
                <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                  {isAr ? 'عند الفتح (تبويب 1)' : 'Idle (1 Tab)'}
                </div>
                <div className="text-2xl font-semibold font-mono text-[#1D1D1F] dark:text-[#F5F5F7] mt-0.5">
                  {projected.idleMb} MB
                </div>
              </div>
              <div>
                <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                  {isAr ? '10 تبويبات مفتوحة' : '10 Open Tabs'}
                </div>
                <div className="text-2xl font-semibold font-mono text-[#0071E3] dark:text-[#0A84FF] mt-0.5">
                  {projected.tenTabsMb} MB
                </div>
              </div>
              <div>
                <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                  {isAr ? 'زمن الإقلاع' : 'Cold Start'}
                </div>
                <div className="text-2xl font-semibold font-mono text-[#1D1D1F] dark:text-[#F5F5F7] mt-0.5">
                  {projected.coldStartMs} ms
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hardware Showcase Image */}
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-black/8 dark:border-white/10 bg-white dark:bg-[#14161B] relative min-h-[280px] flex flex-col justify-end">
            {!imageError ? (
              <img
                src={WORKSTATION_IMAGE}
                alt={isAr ? 'حاسوب لينكس ألمنيوم يشغل متصفح كوارتز' : 'Anodized aluminum Linux laptop running Quartz browser'}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-[#1A1D24] dark:to-[#111317] flex items-center justify-center">
                <Cpu className="w-12 h-12 text-[#0071E3]/60" />
              </div>
            )}
            <div className="relative z-10 p-6 bg-gradient-to-t from-black/80 via-black/45 to-transparent text-white">
              <p className="text-xs text-white/80 mb-1">
                {isAr ? 'مكتبة GTK4 + WebKitGTK 6.0 الأصلية' : 'Native GTK4 + WebKitGTK 6.0'}
              </p>
              <p className="text-base font-semibold leading-snug">
                {isAr
                  ? 'لا Electron، لا Node.js في الخلفية، ولا عمليات Blink مكررة — كود آلة مباشر على نواة لينكس.'
                  : 'Zero Electron wrappers, zero background Node processes — pure compiled native code on Linux.'}
              </p>
            </div>
          </div>
        </div>

        {/* Benchmark Comparison Table */}
        <div className="rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#14161B] overflow-x-auto">
          <table className="w-full text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-black/8 dark:border-white/10 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                <th className="py-3.5 px-5 font-medium text-start">
                  {isAr ? 'المتصفح' : 'Browser'}
                </th>
                <th className="py-3.5 px-5 font-medium text-start">
                  {isAr ? 'المحرك والواجهة' : 'Engine & UI'}
                </th>
                <th className="py-3.5 px-5 font-medium text-end">
                  {isAr ? 'الإقلاع البارد' : 'Cold Start'}
                </th>
                <th className="py-3.5 px-5 font-medium text-end">
                  {isAr ? 'رام الخمول' : 'Idle RAM'}
                </th>
                <th className="py-3.5 px-5 font-medium text-end">
                  {isAr ? '10 تبويبات' : '10 Tabs RAM'}
                </th>
                <th className="py-3.5 px-5 font-medium text-end">
                  {isAr ? 'حجم الملف' : 'Binary Size'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 dark:divide-white/8 tabular-nums">
              {comparisons.map((row) => (
                <tr
                  key={row.name}
                  className={
                    row.highlight
                      ? 'bg-[#0071E3]/[0.05] dark:bg-[#0A84FF]/[0.08] font-medium'
                      : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.02]'
                  }
                >
                  <td className="py-3.5 px-5 text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap">
                    {row.name}
                  </td>
                  <td className="py-3.5 px-5 text-[#6E6E73] dark:text-[#A1A1A6] whitespace-nowrap">
                    {row.engine}
                  </td>
                  <td className="py-3.5 px-5 text-end font-mono text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap">
                    {row.coldStart}
                  </td>
                  <td className="py-3.5 px-5 text-end font-mono text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap">
                    {row.idleRam}
                  </td>
                  <td className="py-3.5 px-5 text-end font-mono text-[#0071E3] dark:text-[#0A84FF] whitespace-nowrap">
                    {row.tenTabsRam}
                  </td>
                  <td className="py-3.5 px-5 text-end font-mono text-[#6E6E73] dark:text-[#A1A1A6] whitespace-nowrap">
                    {row.binarySize}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
