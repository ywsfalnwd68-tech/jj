import { useState, useEffect, useMemo } from 'react';
import { Copy, Check, Printer, ArrowUp } from 'lucide-react';
import { Header } from './components/Header';
import { HeroPhoto } from './components/HeroPhoto';
import { SidebarCard } from './components/SidebarCard';
import { CommentsSection } from './components/CommentsSection';
import {
  ARTICLE_META,
  PLAYING_STYLE_ITEMS,
  ACHIEVEMENTS_LIST,
  CAREER_STATS,
  REFERENCES_LIST,
} from './data/profileData';

type HonorsFilter = 'all' | 'collective' | 'individual';
type StatsFilter = 'all' | 'club' | 'national';

export default function App() {
  const [readProgress, setReadProgress] = useState(0);
  const [sharedRecently, setSharedRecently] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [honorsFilter, setHonorsFilter] = useState<HonorsFilter>('all');
  const [statsFilter, setStatsFilter] = useState<StatsFilter>('all');
  const [highlightedRefId, setHighlightedRefId] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setReadProgress(scrollTop / docHeight);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: ARTICLE_META.headline,
          text: ARTICLE_META.deck,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setSharedRecently(true);
      setTimeout(() => setSharedRecently(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopySummary = async () => {
    const summaryText = `${ARTICLE_META.headline}\n${ARTICLE_META.publishedDateFull} — ${ARTICLE_META.publicationName}\n\n${ARTICLE_META.deck}\n\nالميلاد: 2 أبريل 2005 | النادي: نادي القوة الجوية | القميص: 4 | المنتخب العراقي: 10 مباريات (4 أهداف).`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const jumpToReference = (refId: number) => {
    const el = document.getElementById(`ref-${refId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedRefId(refId);
      setTimeout(() => setHighlightedRefId(null), 2600);
    }
  };

  const renderCitationButton = (refId: number) => (
    <button
      key={refId}
      type="button"
      onClick={() => jumpToReference(refId)}
      aria-label={`الانتقال إلى المرجع رقم ${refId}`}
      className="inline-block text-xs font-semibold text-[#9B1C24] hover:underline mx-0.5 align-super cursor-pointer tabular-nums"
    >
      [{refId}]
    </button>
  );

  const filteredAchievements = useMemo(() => {
    if (honorsFilter === 'all') return ACHIEVEMENTS_LIST;
    return ACHIEVEMENTS_LIST.filter((item) => item.type === honorsFilter);
  }, [honorsFilter]);

  const collectiveCount = useMemo(
    () => ACHIEVEMENTS_LIST.filter((item) => item.type === 'collective').length,
    []
  );
  const individualCount = useMemo(
    () => ACHIEVEMENTS_LIST.filter((item) => item.type === 'individual').length,
    []
  );

  const filteredStats = useMemo(() => {
    if (statsFilter === 'all') return CAREER_STATS;
    return CAREER_STATS.filter((row) => row.category === statsFilter);
  }, [statsFilter]);

  const statsTotals = useMemo(() => {
    return filteredStats.reduce(
      (acc, row) => ({
        matches: acc.matches + row.matches,
        goals: acc.goals + row.goals,
        assists: acc.assists + row.assists,
      }),
      { matches: 0, goals: 0, assists: 0 }
    );
  }, [filteredStats]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1917]">
      <Header
        readProgress={readProgress}
        onShare={handleShare}
        sharedRecently={sharedRecently}
      />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Clean Unboxed Breadcrumb & Publication Metadata */}
        <div className="pb-6 border-b border-stone-200">
          <nav
            aria-label="مسار التنقل"
            className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-4"
          >
            {ARTICLE_META.breadcrumbs.map((crumb, idx) => (
              <span key={crumb} className="inline-flex items-center gap-2">
                <span className={idx === ARTICLE_META.breadcrumbs.length - 1 ? 'text-[#9B1C24] font-medium' : ''}>
                  {crumb}
                </span>
                {idx < ARTICLE_META.breadcrumbs.length - 1 && (
                  <span className="text-stone-300" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
            <span className="text-stone-300" aria-hidden="true">
              /
            </span>
            <span className="tabular-nums">خبر #{ARTICLE_META.articleId}</span>
          </nav>

          {/* Publication Date & Edition Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-stone-600 mb-4">
            <span className="font-semibold text-[#9B1C24]">{ARTICLE_META.publishedStatus}</span>
            <span aria-hidden="true">·</span>
            <time dateTime="2023-09-14" className="tabular-nums font-medium text-stone-800">
              {ARTICLE_META.publishedDateFull}
            </time>
            <span aria-hidden="true">·</span>
            <span>{ARTICLE_META.dateline}</span>
            <span aria-hidden="true">·</span>
            <span>{ARTICLE_META.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{ARTICLE_META.editorialLabel}</span>
          </div>

          {/* Dominant Broadsheet Headline */}
          <h1
            className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-stone-950 leading-[1.35] max-w-4xl mb-4"
            style={{ textWrap: 'balance' }}
          >
            {ARTICLE_META.headline}
          </h1>

          {/* Lead Deck */}
          <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-3xl">
            {ARTICLE_META.deck}
          </p>

          {/* Article Utility Actions */}
          <div className="no-print flex flex-wrap items-center gap-3 mt-6">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-stone-800 bg-white hover:bg-stone-100 border border-stone-300 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedSummary ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>تم نسخ ملخص الخبر</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-stone-500" aria-hidden="true" />
                  <span>نسخ ملخص الخبر</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-stone-800 bg-white hover:bg-stone-100 border border-stone-300 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4 text-stone-500" aria-hidden="true" />
              <span>طباعة</span>
            </button>
          </div>
        </div>

        {/* 70% Main Article Column / 30% Sticky Bio & Archive Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4 items-start">
          {/* Main Editorial Column */}
          <article className="lg:col-span-8 min-w-0">
            <HeroPhoto
              src={ARTICLE_META.photoUrl}
              caption={ARTICLE_META.photoCaption}
              credit={ARTICLE_META.photoCredit}
            />

            {/* Opening Editorial Paragraph */}
            <div className="max-w-[70ch] text-base sm:text-[17px] leading-[1.85] text-stone-800 space-y-5">
              <p>
                <strong className="font-bold text-stone-950">علي مثنى حسن</strong>{' '}
                <span className="text-stone-600" dir="ltr">
                  (Ali Muthanna Hassan)
                </span>
                ؛ وُلد في 2 أبريل 2005، هو لاعب كرة قدم عراقي محترف يلعب في مركز الهجوم لنادي
                القوة الجوية والمنتخب العراقي. ومنذ بروز اسمه في تقارير المتابعة المحلية في الدوري
                العراقي الذي يشهد تنافساً محتدماً في قمة الترتيب بمشاركة أندية العاصمة وفي مقدمتها
                القوة الجوية والزوراء، يُعد علي مثنى أحد أبرز المواهب الشابة في الكرة العراقية،
                حيث يتميّز بمرونة تكتيكية عالية تسمح له باللعب كرأس حربة صريح أو كمهاجم متأخر،
                ويرتدي القميص رقم 4.{renderCitationButton(1)}
                {renderCitationButton(2)}
              </p>

              {/* Pull Quote without thick colored left bar */}
              <blockquote className="my-8 py-6 border-y border-stone-300 text-center">
                <p className="font-editorial text-2xl sm:text-[26px] italic text-stone-900 leading-relaxed max-w-2xl mx-auto">
                  «في دوري يشتعل فيه الصراع على الصدارة بين القوة الجوية وملاحقيه مثل الزوراء،
                  منحت حيوية علي مثنى حسن الهجومية بُعداً حاسماً في ثلث الملعب الأخير.»
                </p>
              </blockquote>
            </div>

            {/* Section 1: Career */}
            <section id="career" className="pt-10 mt-10 border-t border-stone-200 max-w-[70ch]">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-950 mb-6">
                السيرة المهنية
              </h2>

              <div className="space-y-6 text-base sm:text-[17px] leading-[1.85] text-stone-800">
                <div>
                  <h3 className="text-lg font-bold text-stone-950 mb-2">
                    البدايات ونادي القوة الجوية (التصعيد الرسمي في 2023)
                  </h3>
                  <p>
                    بدأ علي مثنى مسيرته في صفوف نادي القوة الجوية خلال الفترة بين عامي 2020 و2023،
                    حيث تدرّج في الفئات العمرية ولفت الأنظار مبكراً قبل أن يصل رسمياً إلى الفريق
                    الأول في عام 2023؛ عام نشر هذا الملف الرياضي. وبفضل رؤيته الثاقبة للملعب
                    وتحركاته الذكية، استطاع حجز مكانة أساسية في تشكيلة «الصقور»، وخاض 40 مباراة سجل
                    خلالها 19 هدفاً، مساهماً في قيادة الفريق لتحقيق عدة ألقاب محلية، ومتميزاً
                    بقدرته على تحويل مجرى المباريات بلمسة واحدة.{renderCitationButton(1)}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-stone-950 mb-2">
                    المسيرة الدولية مع أسود الرافدين
                  </h3>
                  <p>
                    استُدعي علي لتمثيل المنتخب العراقي في عدة فئات عمرية، وصولاً إلى المنتخب الوطني
                    الأول بدءاً من عام 2024، حيث شارك في 10 مباريات دولية أحرز خلالها 4 أهداف.
                    وتميزت مشاركاته الدولية بالقدرة على التكيف مع مختلف أساليب اللعب، مما جعله
                    خياراً استراتيجياً للمدربين بفضل سرعته في التحول من الحالة الدفاعية إلى
                    الهجومية.{renderCitationButton(3)}
                    {renderCitationButton(6)}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: Playing Style */}
            <section id="style" className="pt-10 mt-10 border-t border-stone-200">
              <div className="max-w-[70ch] mb-6">
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-950 mb-2">
                  أسلوب اللعب والتحليل الفني
                </h2>
                <p className="text-base text-stone-700 leading-relaxed">
                  يُصنف علي مثنى حسن كمهاجم «شامل»؛ فهو لا يعتمد فقط على تسجيل الأهداف، بل يجمع بين
                  ثلاث ركائز فنية رئيسية داخل الملعب:{renderCitationButton(4)}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {PLAYING_STYLE_ITEMS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="bg-white border border-stone-200 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-editorial text-2xl font-bold text-[#9B1C24] tabular-nums block mb-2">
                        {pillar.index}
                      </span>
                      <h3 className="text-base font-bold text-stone-950 mb-2">{pillar.title}</h3>
                      <p className="text-sm text-stone-600 leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Honors & Achievements */}
            <section id="honors" className="pt-10 mt-10 border-t border-stone-200">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-950 mb-1">
                    الإنجازات والبطولات
                  </h2>
                  <p className="text-sm text-stone-600">
                    الألقاب الجماعية مع نادي القوة الجوية والمنتخب الوطني والجوائز الفردية
                  </p>
                </div>

                {/* Interactive Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="تصفية الإنجازات"
                  className="no-print inline-flex items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start shrink-0"
                >
                  {[
                    { key: 'all' as const, label: `الكل (${ACHIEVEMENTS_LIST.length})` },
                    { key: 'collective' as const, label: `جماعية (${collectiveCount})` },
                    { key: 'individual' as const, label: `فردية (${individualCount})` },
                  ].map((tab) => {
                    const active = honorsFilter === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setHonorsFilter(tab.key)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-stone-950 shadow-sm'
                            : 'text-stone-600 hover:text-stone-950'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredAchievements.map((item) => (
                  <div key={item.id} className="bg-white border border-stone-200 p-5">
                    <p className="text-xs font-medium text-[#9B1C24] mb-1">{item.typeLabel}</p>
                    <h3 className="text-base font-bold text-stone-950 mb-1.5">{item.title}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {item.description}
                      {item.citationId ? renderCitationButton(item.citationId) : null}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4: Career Statistics Table */}
            <section id="stats" className="pt-10 mt-10 border-t border-stone-200">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-950 mb-1">
                    إحصائيات اللاعب (تقديرية)
                  </h2>
                  <p className="text-sm text-stone-600">
                    سجل المشاركات والأهداف والتمريرات الحاسمة في البطولات الرسمية
                  </p>
                </div>

                {/* Interactive Stats Tabs */}
                <div
                  role="tablist"
                  aria-label="تصفية الإحصائيات"
                  className="no-print inline-flex items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start shrink-0"
                >
                  {[
                    { key: 'all' as const, label: 'المسيرة الكاملة' },
                    { key: 'club' as const, label: 'القوة الجوية' },
                    { key: 'national' as const, label: 'المنتخب الوطني' },
                  ].map((tab) => {
                    const active = statsFilter === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStatsFilter(tab.key)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-stone-950 shadow-sm'
                            : 'text-stone-600 hover:text-stone-950'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white border border-stone-200 overflow-x-auto">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#FAF9F6] text-xs font-semibold text-stone-600">
                      <th scope="col" className="py-3.5 px-4">
                        الموسم
                      </th>
                      <th scope="col" className="py-3.5 px-4">
                        النادي / المنتخب
                      </th>
                      <th scope="col" className="py-3.5 px-4 text-center">
                        المباريات
                      </th>
                      <th scope="col" className="py-3.5 px-4 text-center">
                        الأهداف
                      </th>
                      <th scope="col" className="py-3.5 px-4 text-center">
                        التمريرات الحاسمة
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 text-sm">
                    {filteredStats.map((row) => (
                      <tr key={row.id} className="hover:bg-stone-50/70 transition-colors">
                        <td className="py-3.5 px-4 font-medium text-stone-900 tabular-nums whitespace-nowrap">
                          {row.season}
                        </td>
                        <td className="py-3.5 px-4 text-stone-800 whitespace-nowrap">{row.team}</td>
                        <td className="py-3.5 px-4 text-center font-medium text-stone-900 tabular-nums">
                          {row.matches}
                        </td>
                        <td className="py-3.5 px-4 text-center font-bold text-[#9B1C24] tabular-nums">
                          {row.goals}
                        </td>
                        <td className="py-3.5 px-4 text-center font-medium text-stone-900 tabular-nums">
                          {row.assists}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-stone-300 bg-[#FAF9F6] text-sm font-bold text-stone-950">
                      <td colSpan={2} className="py-3.5 px-4">
                        المجموع الإجمالي
                      </td>
                      <td className="py-3.5 px-4 text-center tabular-nums">{statsTotals.matches}</td>
                      <td className="py-3.5 px-4 text-center text-[#9B1C24] tabular-nums">
                        {statsTotals.goals}
                      </td>
                      <td className="py-3.5 px-4 text-center tabular-nums">{statsTotals.assists}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </section>

            {/* Section 5: Personal Life & Social */}
            <section className="pt-10 mt-10 border-t border-stone-200 max-w-[70ch]">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-950 mb-3">
                الحياة الشخصية والتواصل
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.85] text-stone-800">
                يُعرف علي مثنى حسن بانضباطه العالي داخل الملعب وخارجه، ويحظى بمتابعة جماهيرية
                واسعة عبر حساباته الرسمية الموثقة في منصتي إنستغرام{' '}
                <span className="font-medium text-stone-950" dir="ltr">
                  (@v.35c)
                </span>{' '}
                وتيك توك{' '}
                <span className="font-medium text-stone-950" dir="ltr">
                  (@ali.muthanna3)
                </span>
                .
              </p>
            </section>

            {/* Section 6: References */}
            <section id="references" className="pt-10 mt-10 border-t border-stone-200">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-950 mb-6">
                المراجع والمصادر
              </h2>

              <ol className="divide-y divide-stone-200 bg-white border border-stone-200 px-5 sm:px-6">
                {REFERENCES_LIST.map((ref) => {
                  const isHighlighted = highlightedRefId === ref.id;
                  return (
                    <li
                      key={ref.id}
                      id={`ref-${ref.id}`}
                      className={`py-4 transition-colors ${
                        isHighlighted ? 'bg-[#9B1C24]/5 -mx-5 sm:-mx-6 px-5 sm:px-6' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-bold text-[#9B1C24] tabular-nums pt-0.5 shrink-0">
                          [{ref.id}]
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-stone-900 leading-snug">
                            {ref.title}
                          </p>
                          <p className="text-xs text-stone-500 mt-1">
                            {ref.source} · {ref.publishedDate} · تاريخ الاطلاع: {ref.accessDate}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Section 7: Reader Comments */}
            <CommentsSection />
          </article>

          {/* 30% Sticky Bio & Archive Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <SidebarCard />
          </div>
        </div>
      </main>

      {/* Clean Broadsheet Footer */}
      <footer className="border-t border-stone-200 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600">
          <p>
            {ARTICLE_META.publicationName} — أرشيف كرة القدم العراقية · خبر رقم{' '}
            <span className="tabular-nums">{ARTICLE_META.articleId}</span> ·{' '}
            <span className="font-medium text-stone-800">{ARTICLE_META.publishedStatus}</span>
          </p>
          <a
            href="#top"
            className="no-print inline-flex items-center gap-1.5 font-medium text-stone-800 hover:text-[#9B1C24] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>العودة إلى أعلى الصفحة</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
