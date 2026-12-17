import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';
import {
  PLAYER_FACT_CARD,
  CAREER_TIMELINE,
  RELATED_ARCHIVE_REPORTS,
} from '../data/profileData';

export function SidebarCard() {
  const [expandedReportId, setExpandedReportId] = useState<string | null>('zawraa-pressure');
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);

  const handleCopyAccount = async (handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopiedHandle(handle);
      setTimeout(() => setCopiedHandle(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <aside className="space-y-8">
      {/* Official Fact Sheet */}
      <section
        aria-labelledby="fact-sheet-heading"
        className="bg-white border border-stone-200 p-6"
      >
        <div className="pb-4 border-b border-stone-200">
          <p className="text-xs text-[#9B1C24] font-medium mb-1">
            بطاقة البيانات الرسمية · رقم القميص {PLAYER_FACT_CARD.jerseyNumber}
          </p>
          <h2
            id="fact-sheet-heading"
            className="font-editorial text-2xl font-bold text-stone-950"
          >
            {PLAYER_FACT_CARD.fullNameAr}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5" dir="ltr">
            {PLAYER_FACT_CARD.fullNameEn}
          </p>
        </div>

        <dl className="divide-y divide-stone-200 text-sm">
          <div className="py-3 flex items-baseline justify-between gap-4">
            <dt className="text-stone-500 shrink-0">الميلاد</dt>
            <dd className="font-medium text-stone-900 text-left tabular-nums">
              {PLAYER_FACT_CARD.birthDate}
            </dd>
          </div>
          <div className="py-3 flex items-baseline justify-between gap-4">
            <dt className="text-stone-500 shrink-0">الجنسية</dt>
            <dd className="font-medium text-stone-900 text-left">
              {PLAYER_FACT_CARD.nationality}
            </dd>
          </div>
          <div className="py-3 flex items-baseline justify-between gap-4">
            <dt className="text-stone-500 shrink-0">المركز</dt>
            <dd className="font-medium text-stone-900 text-left">
              {PLAYER_FACT_CARD.position}
            </dd>
          </div>
          <div className="py-3 flex items-baseline justify-between gap-4">
            <dt className="text-stone-500 shrink-0">النادي الحالي</dt>
            <dd className="font-medium text-stone-900 text-left">
              {PLAYER_FACT_CARD.currentClub}
            </dd>
          </div>
          <div className="py-3 flex items-baseline justify-between gap-4">
            <dt className="text-stone-500 shrink-0">رقم القميص</dt>
            <dd className="font-bold text-[#9B1C24] text-left tabular-nums">
              {PLAYER_FACT_CARD.jerseyNumber}
            </dd>
          </div>
          <div className="py-3 flex items-baseline justify-between gap-4">
            <dt className="text-stone-500 shrink-0">تاريخ النشر</dt>
            <dd className="font-medium text-stone-900 text-left tabular-nums">
              {PLAYER_FACT_CARD.publishedDate}
            </dd>
          </div>
        </dl>

        {/* Timeline inside the official bio panel separated by hairline divider */}
        <div className="pt-5 mt-2 border-t border-stone-200">
          <h3 className="text-sm font-semibold text-stone-900 mb-4">
            التسلسل الزمني للمسيرة
          </h3>
          <ol className="space-y-4">
            {CAREER_TIMELINE.map((item) => (
              <li
                key={item.title}
                className="pb-4 last:pb-0 border-b last:border-b-0 border-stone-100"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-stone-900">{item.title}</span>
                  <span className="text-xs text-stone-500 tabular-nums shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">{item.subtitle}</p>
                <p className="text-xs font-medium text-stone-700 mt-1">{item.summary}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Official Social Accounts */}
        <div className="pt-5 mt-5 border-t border-stone-200">
          <h3 className="text-sm font-semibold text-stone-900 mb-3">الحسابات الرسمية</h3>
          <div className="space-y-2.5">
            {[
              { platform: 'إنستغرام', handle: '@v.35c' },
              { platform: 'تيك توك', handle: '@ali.muthanna3' },
            ].map((acc) => (
              <div
                key={acc.handle}
                className="flex items-center justify-between gap-3 py-2 px-3 bg-[#FAF9F6] border border-stone-200"
              >
                <div>
                  <span className="text-xs text-stone-500 block">{acc.platform}</span>
                  <span className="text-sm font-medium text-stone-900" dir="ltr">
                    {acc.handle}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyAccount(acc.handle)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:text-[#9B1C24] bg-white border border-stone-200 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedHandle === acc.handle ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>نُسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>نسخ</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Al-Khaleej Iraqi Football Archive & Related Reports */}
      <section
        aria-labelledby="archive-heading"
        className="bg-white border border-stone-200 p-6"
      >
        <div className="pb-4 border-b border-stone-200">
          <h2 id="archive-heading" className="font-editorial text-xl font-bold text-stone-950">
            أرشيف تقارير الخليج · الكرة العراقية
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            متابعات الدوري العراقي ومسيرة اللاعب منذ عام 2023
          </p>
        </div>

        <div className="divide-y divide-stone-200">
          {RELATED_ARCHIVE_REPORTS.map((report) => {
            const isExpanded = expandedReportId === report.id;
            return (
              <article key={report.id} className="py-4 first:pt-4 last:pb-0">
                <div className="flex items-center gap-2 text-xs text-stone-500 mb-1.5">
                  <span className="font-medium text-[#9B1C24]">{report.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{report.date}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedReportId(isExpanded ? null : report.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-right flex items-start justify-between gap-3 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9B1C24]"
                >
                  <h3 className="text-sm font-semibold text-stone-900 group-hover:text-[#9B1C24] transition-colors leading-snug">
                    {report.headline}
                  </h3>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                </button>
                <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{report.excerpt}</p>
                {isExpanded && (
                  <p className="text-xs text-stone-700 bg-[#FAF9F6] border border-stone-200 p-3 mt-3 leading-relaxed">
                    {report.fullNote}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
