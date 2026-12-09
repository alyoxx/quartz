import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BatteryCharging, Flame, Layers, Plus, RotateCcw, ShieldAlert, Zap } from 'lucide-react';
import { Locale } from '../types/browser';

interface CompetitorRoastSectionProps {
  locale: Locale;
}

export const CompetitorRoastSection: React.FC<CompetitorRoastSectionProps> = ({ locale }) => {
  const isAr = locale === 'ar';
  const [simTabs, setSimTabs] = useState<number>(12);
  const [laptopRamGb, setLaptopRamGb] = useState<number>(8);
  const [chromeSnackCount, setChromeSnackCount] = useState<number>(3);

  const quartzRam = Number(
    (38 + Math.min(simTabs, 2) * 14 + Math.max(0, simTabs - 2) * 0.4).toFixed(1)
  );
  const firefoxRam = Math.round(180 + simTabs * 74);
  const edgeRam = Math.round(250 + simTabs * 96);
  const chromeRam = Math.round(310 + simTabs * 118);

  const laptopRamMb = laptopRamGb * 1024;
  const chromePct = Math.min(100, Math.round((chromeRam / laptopRamMb) * 100));
  const firefoxPct = Math.min(100, Math.round((firefoxRam / laptopRamMb) * 100));
  const quartzPct = Math.max(1, Math.round((quartzRam / laptopRamMb) * 100));

  const extraBatteryMinutes = Math.round(24 + simTabs * 3.4);
  const batteryHours = Math.floor(extraBatteryMinutes / 60);
  const batteryMins = extraBatteryMinutes % 60;
  const chromeOverheating = chromePct >= 40 || simTabs >= 18;

  const maxBar = Math.max(3200, chromeRam + 200);

  const racers = [
    {
      name: 'Quartz (Rust + WebKitGTK)',
      ram: quartzRam,
      pctOfLaptop: quartzPct,
      note: isAr ? 'تجميد تلقائي للخاملة عند 0.4 MB' : 'Auto-hibernates idle tabs to 0.4 MB',
      color: 'bg-[#0A84FF]',
      textColor: 'text-[#0A84FF]',
      shake: false,
    },
    {
      name: 'Mozilla Firefox',
      ram: firefoxRam,
      pctOfLaptop: firefoxPct,
      note: isAr ? 'يتصاعد استهلاكه مع كل تبويب وتبدأ المروحة بالصراخ' : 'Memory climbs steadily per tab',
      color: 'bg-[#FF9F0A]',
      textColor: 'text-[#FF9F0A]',
      shake: firefoxPct >= 50,
    },
    {
      name: 'Microsoft Edge',
      ram: edgeRam,
      pctOfLaptop: Math.min(100, Math.round((edgeRam / laptopRamMb) * 100)),
      note: isAr ? 'محرك Chromium مكرر مع خدمات خلفية ثقيلة' : 'Chromium fork + heavy background bloat',
      color: 'bg-[#BF5AF2]',
      textColor: 'text-[#BF5AF2]',
      shake: false,
    },
    {
      name: 'Google Chrome',
      ram: chromeRam,
      pctOfLaptop: chromePct,
      note: isAr ? 'يلتهم الرام كأنها بوفيه مفتوح ويسجل كل نقرة' : 'Treats your RAM like an all-you-can-eat buffet',
      color: 'bg-[#FF453A]',
      textColor: 'text-[#FF453A]',
      shake: chromeOverheating,
    },
  ];

  return (
    <section
      id="versus"
      className="py-16 md:py-24 border-t border-black/8 dark:border-white/8 bg-[#EFEFF2] dark:bg-[#08090C]"
    >
      <div className="max-w-[1220px] mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="text-xs font-medium text-[#FF453A] mb-2">
            {isAr ? '00. المواجهة المباشرة مع العمالقة' : '00. Quartz vs. Legacy RAM Monsters'}
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] text-balance">
            {isAr
              ? 'احسب ضريبة الرام والبطارية التي يسرقها Chrome وFirefox من جهازك'
              : 'Calculate the RAM & battery tax Chrome and Firefox steal from your Linux machine'}
          </h2>
          <p className="mt-3 text-base text-[#6E6E73] dark:text-[#A1A1A6] max-w-2xl">
            {isAr
              ? 'اختر حجم رام حاسوبك وعدد تبويباتك اليومية لترى النتيجة الصادمة بالأرقام.'
              : 'Select your laptop RAM and daily tab count to inspect the real system toll.'}
          </p>
        </motion.div>

        {/* RAM & Battery Tax Calculator + Live Animated Stress Race */}
        <div className="p-6 md:p-8 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#111318] mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 mb-8 border-b border-black/8 dark:border-white/8 items-center">
            <div className="lg:col-span-7 flex flex-wrap items-center gap-6">
              <div>
                <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
                  {isAr ? 'حجم رام جهازك (Laptop RAM)' : 'Your Machine RAM'}
                </div>
                <div className="inline-flex p-1 rounded-xl bg-black/[0.045] dark:bg-white/[0.06]">
                  {[4, 8, 16, 32].map((gb) => (
                    <button
                      key={gb}
                      type="button"
                      onClick={() => setLaptopRamGb(gb)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                        laptopRamGb === gb
                          ? 'bg-white dark:bg-[#23262F] text-[#1D1D1F] dark:text-white shadow-xs'
                          : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                      }`}
                    >
                      {gb} GB
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
                  {isAr ? 'عدد التبويبات اليومية' : 'Daily Open Tabs'}
                </div>
                <div className="inline-flex flex-wrap items-center gap-1.5">
                  {[5, 12, 20, 30].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setSimTabs(count)}
                      className={`px-3 py-1.5 rounded-xl font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        simTabs === count
                          ? 'bg-[#0A84FF] text-white'
                          : 'bg-black/5 dark:bg-white/6 text-[#1D1D1F] dark:text-[#D1D1D6] hover:bg-black/10 dark:hover:bg-white/12'
                      }`}
                    >
                      {count} {isAr ? 'تبويب' : 'Tabs'}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSimTabs((prev) => Math.min(40, prev + 4))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#FF453A]/15 text-[#FF453A] hover:bg-[#FF453A]/25 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+4</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Battery & RAM Saved Output */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#0B0D11] border border-black/8 dark:border-white/8 tabular-nums">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#30D158] font-medium mb-1">
                  <BatteryCharging className="w-4 h-4 shrink-0" />
                  <span>{isAr ? 'عمر بطارية إضافي' : 'Extra Battery / Day'}</span>
                </div>
                <div className="text-xl md:text-2xl font-bold font-mono text-[#1D1D1F] dark:text-white">
                  +{batteryHours > 0 ? `${batteryHours}h ${batteryMins}m` : `${batteryMins}m`}
                </div>
              </div>

              <div>
                <div className="text-xs text-[#0A84FF] font-medium mb-1">
                  {isAr ? 'الرام المحرر لك' : 'RAM Reclaimed'}
                </div>
                <div className="text-xl md:text-2xl font-bold font-mono text-[#0A84FF]">
                  {Math.max(0, Math.round(chromeRam - quartzRam)).toLocaleString()} MB
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {racers.map((racer) => {
              const pct = Math.min(100, Math.max(2.5, (racer.ram / maxBar) * 100));
              return (
                <motion.div
                  key={racer.name}
                  animate={racer.shake ? { x: [0, -2, 2, -1, 0] } : { x: 0 }}
                  transition={
                    racer.shake
                      ? { repeat: Infinity, repeatDelay: 2.5, duration: 0.35 }
                      : { duration: 0.2 }
                  }
                >
                  <div className="flex items-baseline justify-between gap-4 mb-1.5">
                    <div>
                      <span className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {racer.name}
                      </span>
                      <span className="hidden sm:inline text-xs text-[#6E6E73] dark:text-[#8E8E93] mx-2">
                        · {racer.note}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 tabular-nums">
                      <span className="text-xs text-[#6E6E73] dark:text-[#8E8E93]">
                        {racer.pctOfLaptop}% {isAr ? 'من جهازك' : 'of RAM'}
                      </span>
                      <span className={`font-mono text-sm font-bold ${racer.textColor}`}>
                        {racer.ram.toLocaleString()} MB
                      </span>
                    </div>
                  </div>

                  <div className="h-3.5 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.06] overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${racer.color}`}
                      initial={false}
                      animate={{ scaleX: pct / 100 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      style={{ width: '100%', transformOrigin: isAr ? 'right' : 'left' }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Famous Memes Arena */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Meme 1: Chrome Hungry for RAM */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#111318] flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#FF453A]">
                {isAr ? 'ميم شهير · Chrome & RAM' : 'Classic Meme · Chrome & RAM'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setChromeSnackCount((c) => Math.min(8, c + 1))}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#FF453A]/15 text-[#FF453A] hover:bg-[#FF453A]/25 whitespace-nowrap"
                >
                  {isAr ? 'أطعم Chrome رام جديد' : 'Feed Chrome RAM'}
                </button>
                <button
                  type="button"
                  onClick={() => setChromeSnackCount(1)}
                  aria-label="Reset RAM snacks"
                  className="p-1 rounded-lg text-[#6E6E73] hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] dark:bg-[#090A0D] border border-black/8 dark:border-white/8 p-5 flex flex-col items-center text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <motion.div
                  animate={{ scale: 1 + chromeSnackCount * 0.05 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="w-16 h-16 rounded-full border-4 border-[#FF453A] bg-[#1C1F26] flex items-center justify-center relative shrink-0"
                >
                  <div className="w-6 h-6 rounded-full bg-[#0A84FF] border-2 border-white" />
                </motion.div>

                <span className="text-xl font-bold text-[#6E6E73]">→</span>

                <div className="flex flex-wrap gap-1.5 max-w-[160px] justify-center">
                  {Array.from({ length: chromeSnackCount }).map((_, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="px-2 py-1 rounded bg-[#30D158]/15 border border-[#30D158]/40 font-mono text-[10px] font-semibold text-[#30D158]"
                    >
                      2GB RAM
                    </motion.div>
                  ))}
                </div>
              </div>

              <p className="text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
                {isAr
                  ? '«الـ 16 جيجا رام الفاضية دي... عشاني؟»'
                  : '"Is for me? 👉👈" — Google Chrome looking at your free 16 GB RAM'}
              </p>
              <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">
                {isAr
                  ? `Chrome التهم الآن ${chromeSnackCount * 2} GB عشان يفتح 4 تبويبات فقط — بينما Quartz أخذ 0.04 GB.`
                  : `Chrome just ate ${chromeSnackCount * 2} GB for 4 tabs. Quartz used 0.04 GB.`}
              </p>
            </div>
          </motion.div>

          {/* Meme 2: "This Is Fine" Laptop Fan on Fire */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#111318] flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#FF9F0A]">
                {isAr ? 'ميم شهير · This Is Fine' : 'Classic Meme · This Is Fine'}
              </span>
              <span className="font-mono text-xs text-[#FF9F0A] tabular-nums">CPU 98°C</span>
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] dark:bg-[#090A0D] border border-black/8 dark:border-white/8 p-5 flex flex-col items-center text-center">
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                  className="p-3 rounded-2xl bg-[#FF9F0A]/15 border border-[#FF9F0A]/30 text-[#FF9F0A]"
                >
                  <Flame className="w-7 h-7" />
                </motion.div>
                <div className="text-start">
                  <div className="font-mono text-xs text-[#FF453A]">SWAP: 100% FULL</div>
                  <div className="font-mono text-xs text-[#FF9F0A]">FAN: 6,800 RPM</div>
                  <div className="font-mono text-xs text-[#A1A1A6]">Firefox + {simTabs} Tabs</div>
                </div>
              </div>

              <p className="text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
                {isAr
                  ? '«الوضع تمام جداً...» — مستخدم Chrome وFirefox على لابتوب لينكس'
                  : '"This is fine." — Opening Firefox & Chrome on a Linux laptop'}
              </p>
              <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                {isAr
                  ? 'في Quartz المروحة لا تتحرك أصلاً لأن الواجهة أصلية بدون JavaScript والتبويبات الخاملة تنام تلقائياً.'
                  : 'On Quartz your fans stay silent: native Rust UI + automatic tab hibernation.'}
              </p>
            </div>
          </motion.div>

          {/* Meme 3: Drake Upgrade */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#111318] flex flex-col justify-between gap-4"
          >
            <div className="text-xs font-medium text-[#0A84FF]">
              {isAr ? 'ميم الاختيار الصح · Drake Upgrade' : 'Classic Meme · The Upgrade'}
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div className="p-4 rounded-2xl bg-[#FF453A]/[0.08] border border-[#FF453A]/25 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="w-5 h-5 text-[#FF453A] shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-[#FF453A]">
                      {isAr ? 'مرفوض نهائياً' : 'Hard Pass'}
                    </div>
                    <div className="text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {isAr
                        ? 'تحميل 400 MB من Chrome فقط لعرض صفحة ويب واحدة مع إعلانات وتجسس'
                        : 'Installing 400 MB of Chrome bloat just to read a webpage while tracked'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0A84FF]/[0.1] border border-[#0A84FF]/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-[#0A84FF] shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-[#0A84FF]">
                      {isAr ? 'الاختيار الذكي' : 'Pure Bliss'}
                    </div>
                    <div className="text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {isAr
                        ? 'ملف Quartz حجمه 4.8 MB يفتح في 118ms بواجهة أبل و8 محركات بحث'
                        : '4.8 MB native Quartz binary booting in 118 ms with Apple UI & 8 search engines'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Meme 4: Distracted Developer */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#111318] flex flex-col justify-between gap-4"
          >
            <div className="text-xs font-medium text-[#30D158]">
              {isAr ? 'ميم النظرة الجانبية · Distracted Linux User' : 'Classic Meme · Switching Sides'}
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] dark:bg-[#090A0D] border border-black/8 dark:border-white/8 p-5">
              <div className="grid grid-cols-3 gap-2 text-center mb-4">
                <div className="p-3 rounded-xl bg-black/5 dark:bg-white/[0.04]">
                  <Layers className="w-5 h-5 mx-auto mb-1 text-[#0A84FF]" />
                  <div className="text-[11px] font-semibold text-[#0A84FF]">Quartz</div>
                  <div className="font-mono text-[10px] text-[#30D158]">{quartzRam} MB</div>
                </div>
                <div className="p-3 rounded-xl bg-black/5 dark:bg-white/[0.04] flex flex-col justify-center">
                  <div className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {isAr ? 'مستخدم لينكس' : 'Linux User'}
                  </div>
                  <div className="text-[10px] text-[#6E6E73]">
                    {isAr ? '(يلتفت بانبهار)' : '(turning head)'}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-black/5 dark:bg-white/[0.04] opacity-65">
                  <Flame className="w-5 h-5 mx-auto mb-1 text-[#FF453A]" />
                  <div className="text-[11px] font-semibold text-[#FF453A]">Chrome / Edge</div>
                  <div className="font-mono text-[10px] text-[#FF453A]">
                    {chromeRam.toLocaleString()} MB
                  </div>
                </div>
              </div>

              <p className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] text-center">
                {isAr
                  ? 'أول ما تكتشف إن التبويب المجمد في Quartz يستهلك 0.4 MB بدل 150 MB في Chrome!'
                  : 'The exact moment you realize hibernated Quartz tabs cost 0.4 MB instead of 150 MB.'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
