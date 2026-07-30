import React from 'react';
import { NewsArticle } from '../types';
import { NewsCard } from '../components/NewsCard';
import { Bookmark, ArrowLeft } from 'lucide-react';

interface BookmarkViewProps {
  articles: NewsArticle[];
  bookmarkedIds: number[];
  onSelectArticle: (slug: string) => void;
  onNavigateHome: () => void;
  onToggleBookmark: (id: number) => void;
}

export const BookmarkView: React.FC<BookmarkViewProps> = ({
  articles,
  bookmarkedIds,
  onSelectArticle,
  onNavigateHome,
  onToggleBookmark,
}) => {
  const savedArticles = articles.filter((a) => bookmarkedIds.includes(a.id));

  return (
    <div className="space-y-8 pb-12 font-poppins">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-blue-600 bg-slate-100 px-3 py-1 rounded-md font-semibold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
            <Bookmark className="w-5 h-5 fill-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 uppercase">
              BERITA TERSIMPAN (BOOKMARKS)
            </h1>
            <p className="text-xs text-slate-500">
              Total <strong className="text-blue-600">{savedArticles.length}</strong> berita disimpan di browser Anda
            </p>
          </div>
        </div>
      </div>

      {savedArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedArticles.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              onSelect={onSelectArticle}
              isBookmarked={true}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-slate-200 p-8 space-y-3">
          <p className="text-slate-600 font-medium text-sm">
            Belum ada berita yang Anda simpan.
          </p>
          <p className="text-xs text-slate-400">
            Klik ikon penanda (bookmark) pada berita manapun untuk menyimpannya agar dapat dibaca nanti.
          </p>
        </div>
      )}
    </div>
  );
};
