import { useState, useEffect, FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import { INITIAL_COMMENTS, ReaderComment } from '../data/profileData';

const STORAGE_KEY = 'alkhaleej_ali_muthanna_comments_v1';

export function CommentsSection() {
  const [comments, setComments] = useState<ReaderComment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ReaderComment[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial comments
    }
    return INITIAL_COMMENTS;
  });

  const [author, setAuthor] = useState('');
  const [body, setBody] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedAuthor = author.trim();
    const trimmedBody = body.trim();

    if (!trimmedAuthor || !trimmedBody) {
      setErrorMessage('يرجى إدخال الاسم ونص التعليق قبل الإرسال.');
      return;
    }

    const formattedDate = new Intl.DateTimeFormat('ar-IQ', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());

    const newComment: ReaderComment = {
      id: `user-${Date.now()}`,
      author: trimmedAuthor,
      date: formattedDate,
      body: trimmedBody,
      isUserAdded: true,
    };

    setComments((prev) => [newComment, ...prev]);
    setAuthor('');
    setBody('');
    setErrorMessage('');
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  const handleDelete = (id: string) => {
    setComments((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section
      id="comments"
      aria-labelledby="comments-heading"
      className="pt-10 mt-10 border-t border-stone-200"
    >
      <div className="flex items-baseline justify-between gap-4 mb-6">
        <h2 id="comments-heading" className="font-editorial text-2xl font-bold text-stone-950">
          آراء القراء
        </h2>
        <span className="text-xs text-stone-500 tabular-nums">
          {comments.length} {comments.length === 1 ? 'تعليق' : 'تعليقات'}
        </span>
      </div>

      {/* Add Comment Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-stone-200 p-5 sm:p-6 mb-8 no-print"
      >
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label htmlFor="comment-author" className="block text-sm font-medium text-stone-800 mb-1.5">
              الاسم
            </label>
            <input
              id="comment-author"
              type="text"
              value={author}
              onChange={(e) => {
                setAuthor(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="مثال: مصطفى البغدادي"
              maxLength={60}
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#9B1C24]"
            />
            <p className="text-xs text-stone-500 mt-1.5">
              يُحفظ تعليقك محلياً في صفحة الخبر لعرضه ضمن أرشيف القراء.
            </p>
          </div>

          <div>
            <label htmlFor="comment-body" className="block text-sm font-medium text-stone-800 mb-1.5">
              التعليق
            </label>
            <textarea
              id="comment-body"
              rows={3}
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="أضف رأيك حول مسيرة علي مثنى حسن مع القوة الجوية والمنتخب..."
              maxLength={500}
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-stone-300 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#9B1C24]"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="text-xs font-medium text-[#9B1C24]">
              {errorMessage}
            </p>
          )}

          {submitSuccess && (
            <p role="status" className="text-xs font-medium text-emerald-800">
              تمت إضافة تعليقك وحفظه بنجاح.
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-medium text-white bg-stone-900 hover:bg-[#9B1C24] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              إضافة التعليق
            </button>
          </div>
        </div>
      </form>

      {/* Comments List */}
      <div className="divide-y divide-stone-200 bg-white border border-stone-200 px-5 sm:px-6">
        {comments.map((comment) => (
          <article key={comment.id} className="py-5">
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="text-sm font-bold text-stone-950">{comment.author}</h3>
                <span className="text-stone-300" aria-hidden="true">
                  ·
                </span>
                <time className="text-xs text-stone-500 tabular-nums">{comment.date}</time>
              </div>
              {comment.isUserAdded && (
                <button
                  type="button"
                  onClick={() => handleDelete(comment.id)}
                  aria-label="حذف التعليق"
                  className="no-print inline-flex items-center gap-1 text-xs text-stone-500 hover:text-[#9B1C24] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>حذف</span>
                </button>
              )}
            </div>
            <p className="text-sm text-stone-700 leading-relaxed">{comment.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
