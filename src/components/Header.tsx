import { Share2, Check } from 'lucide-react';

interface HeaderProps {
  readProgress: number;
  onShare: () => void;
  sharedRecently: boolean;
}

const NAV_LINKS = [
  { href: '#career', label: 'السيرة المهنية' },
  { href: '#style', label: 'أسلوب اللعب' },
  { href: '#honors', label: 'البطولات' },
  { href: '#stats', label: 'الإحصائيات' },
  { href: '#references', label: 'المراجع' },
];

export function Header({ readProgress, onShare, sharedRecently }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-stone-200">
      {/* Reading progress hairline */}
      <div
        className="h-[2px] bg-[#9B1C24] origin-right transition-transform duration-150 will-change-transform"
        style={{ transform: `scaleX(${Math.min(Math.max(readProgress, 0), 1)})` }}
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-editorial text-2xl font-bold tracking-tight text-[#9B1C24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B1C24]"
        >
          الخليج الرياضي
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="أقسام الملف"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 border-b border-transparent hover:border-[#9B1C24] hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B1C24]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#9B1C24] hover:bg-[#7F151C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B1C24]"
          >
            {sharedRecently ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>تم نسخ الرابط</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>مشاركة الخبر</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
