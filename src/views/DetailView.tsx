import React, { useState, useEffect } from 'react';
import { NewsArticle, Comment } from '../types';
import { Clock, Eye, Bookmark, BookmarkCheck, Share2, MessageSquare, Send, ArrowLeft, Check } from 'lucide-react';

interface DetailViewProps {
  articleParam: string;
  articles: NewsArticle[];
  onNavigateHome: () => void;
  onSelectCategory: (slug: string) => void;
  bookmarkedIds: number[];
  onToggleBookmark: (id: number) => void;
  onSelectArticle: (slug: string) => void;
}

export const DetailView: React.FC<DetailViewProps> = ({
  articleParam,
  articles,
  onNavigateHome,
  onSelectCategory,
  bookmarkedIds,
  onToggleBookmark,
  onSelectArticle,
}) => {
  const article = articles.find((a) => a.slug === articleParam || String(a.id) === articleParam) || articles[0];

  const [comments, setComments] = useState<Comment[]>([]);
  const [newUserName, setNewUserName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Fetch comments for this article
  useEffect(() => {
    if (article?.id) {
      fetch(`/api/comments?article_id=${article.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setComments(data.data);
          }
        })
        .catch(() => {});
    }
  }, [article?.id]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newCommentText.trim() || !article) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          article_id: article.id,
          user_name: newUserName.trim(),
          comment_text: newCommentText.trim(),
        }),
      });

      const data = await res.json();
      if (data.success) {
        setComments([data.data, ...comments]);
        setNewUserName('');
        setNewCommentText('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  if (!article) {
    return (
      <div className="text-center py-20 bg-white rounded-xl p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Berita Tidak Ditemukan</h2>
        <button
          onClick={onNavigateHome}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold text-sm"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  const isBookmarked = bookmarkedIds.includes(article.id);
  const relatedArticles = articles
    .filter((a) => a.id !== article.id && a.category_slug === article.category_slug)
    .slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 font-poppins">
      {/* Back Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 bg-white border border-slate-200 px-3.5 py-2 rounded-lg transition-colors shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleBookmark(article.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
              isBookmarked
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            <span>{isBookmarked ? 'Tersimpan' : 'Simpan'}</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-bold transition-colors"
          >
            {copiedShare ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-blue-600" />}
            <span>{copiedShare ? 'URL Tersalin' : 'Bagikan'}</span>
          </button>
        </div>
      </div>

      {/* Main Article Reader Card */}
      <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        {/* Category Tag & Title */}
        <div className="space-y-3">
          <button
            onClick={() => onSelectCategory(article.category_slug)}
            className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider hover:bg-blue-700 transition-colors inline-block"
          >
            {article.category_name}
          </button>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
            {article.title}
          </h1>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-y border-slate-100 py-3 text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">
                {article.author_name.charAt(0)}
              </div>
              <div>
                <span className="font-bold text-slate-900 block">{article.author_name}</span>
                <span className="text-[11px] text-slate-400">Jurnalis Redaksi Sports</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-slate-500">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {new Date(article.created_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-slate-400" />
                {article.views_count.toLocaleString('id-ID')} Pembaca
              </span>
            </div>
          </div>
        </div>

        {/* Hero Article Image */}
        <div className="rounded-xl overflow-hidden aspect-video bg-slate-100 border border-slate-100 shadow-2xs">
          <img
            src={article.image_url}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Snippet Lead Paragraph */}
        <div className="p-4 bg-blue-50/70 border-l-4 border-blue-600 rounded-r-xl">
          <p className="text-sm font-semibold text-slate-800 leading-relaxed italic">
            "{article.snippet}"
          </p>
        </div>

        {/* Article Body Content */}
        <div className="prose max-w-none text-slate-800 leading-relaxed space-y-4 text-sm sm:text-base font-normal">
          {article.content.split('\n\n').map((para, idx) => (
            <p key={idx} className="leading-relaxed">
              {para}
            </p>
          ))}
        </div>

        {/* Tags */}
        <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase">Tags:</span>
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>

      {/* COMMENTS SECTION */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2 font-poppins uppercase">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <span>KOMENTAR PEMBACA ({comments.length})</span>
          </h3>
        </div>

        {/* Add Comment Form */}
        <form onSubmit={handleAddComment} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
          <h4 className="text-xs font-bold text-slate-800 uppercase">Tulis Komentar Anda</h4>
          <div className="grid grid-cols-1 gap-3">
            <input
              type="text"
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
              placeholder="Nama Lengkap Anda..."
              required
              className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
            <textarea
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              placeholder="Berikan pendapat atau respon Anda mengenai berita ini..."
              rows={3}
              required
              className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors shadow-2xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{submitting ? 'Mengirim...' : 'Kirim Komentar'}</span>
          </button>
        </form>

        {/* Existing Comments List */}
        <div className="space-y-4 pt-2">
          {comments.length > 0 ? (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">{comment.user_name}</span>
                  <span className="text-[11px] text-slate-400">
                    {new Date(comment.created_at).toLocaleDateString('id-ID')}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{comment.comment_text}</p>
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-400 text-center py-4">
              Belum ada komentar. Jadilah yang pertama memberikan pendapat!
            </p>
          )}
        </div>
      </section>

      {/* Related News */}
      {relatedArticles.length > 0 && (
        <section className="space-y-4">
          <h3 className="font-bold text-base text-slate-900 uppercase tracking-tight">
            BERITA TERKAIT LAINNYA
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedArticles.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectArticle(rel.slug)}
                className="bg-white border border-slate-200 rounded-xl p-3 cursor-pointer hover:border-blue-500 transition-colors group space-y-2"
              >
                <div className="aspect-video rounded-lg overflow-hidden bg-slate-100">
                  <img
                    src={rel.image_url}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 line-clamp-2">
                  {rel.title}
                </h4>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
