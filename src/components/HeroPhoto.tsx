import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

interface HeroPhotoProps {
  src: string;
  caption: string;
  credit: string;
}

export function HeroPhoto({ src, caption, credit }: HeroPhotoProps) {
  const [imgError, setImgError] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  return (
    <>
      <figure className="my-8 border border-stone-200 bg-white">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-100">
          {!imgError ? (
            <>
              <img
                src={src}
                alt={caption}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-[center_20%]"
              />
              <button
                type="button"
                onClick={() => setIsZoomOpen(true)}
                aria-label="تكبير الصورة"
                className="no-print absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-stone-950/75 hover:bg-stone-950 rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>عرض بحجم كامل</span>
              </button>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-stone-100 to-stone-200">
              <span className="font-editorial text-4xl font-bold text-stone-400 mb-2">#4</span>
              <p className="text-sm font-medium text-stone-700">{caption}</p>
            </div>
          )}
        </div>
        <figcaption className="px-4 py-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
          <span className="font-medium text-stone-800">{caption}</span>
          <span className="text-stone-500">{credit}</span>
        </figcaption>
      </figure>

      {isZoomOpen && !imgError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          className="fixed inset-0 z-50 bg-stone-950/90 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-stone-900 border border-stone-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              aria-label="إغلاق المعاينة"
              className="absolute top-3 left-3 z-10 w-10 h-10 flex items-center justify-center bg-stone-950/80 hover:bg-stone-950 text-white rounded transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={src}
              alt={caption}
              referrerPolicy="no-referrer"
              className="w-full max-h-[80vh] object-contain bg-black"
            />
            <div className="px-5 py-3 border-t border-stone-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-300">
              <span>{caption}</span>
              <span className="text-stone-400">{credit}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
