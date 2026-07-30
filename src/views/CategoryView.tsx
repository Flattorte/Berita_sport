import React from 'react';
import { Category, NewsArticle } from '../types';
import { NewsCard } from '../components/NewsCard';
import { Trophy, ArrowLeft } from 'lucide-react';

interface CategoryViewProps {
  categorySlug: string;
  categories: Category[];
  articles: NewsArticle[];
  onSelectArticle: (slug: string) => void;
  onNavigateHome: () => void;
  bookmarkedIds: number[];
  onToggleBookmark: (id: number) => void;
}

export const CategoryView: React.FC<CategoryViewProps> = ({
  categorySlug,
  categories,
  articles,
  onSelectArticle,
  onNavigateHome,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const currentCategory = categories.find((c) => c.slug === categorySlug) || {
    id: 0,
    name: categorySlug.replace(/-/g, ' ').toUpperCase(),
    slug: categorySlug,
    description: 'Liputan dan kabar terkini seputar cabang olahraga',
    icon: 'Trophy',
  };

  const categoryArticles = articles.filter(
    (a) => a.category_slug.toLowerCase() === categorySlug.toLowerCase()
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Category Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md">
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 text-xs text-blue-200 hover:text-white bg-blue-950/60 px-3 py-1 rounded-full mb-4 border border-blue-700/50 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-amber-300 flex items-center justify-center font-bold text-2xl shadow-inner">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white font-poppins">
              KATEGORI: {currentCategory.name}
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-2xl font-normal">
              {currentCategory.description}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-blue-700/50 flex items-center gap-6 text-xs text-blue-200 font-mono">
          <span>Total Berita: <strong className="text-white font-bold">{categoryArticles.length}</strong></span>
          <span>Status Database: <strong className="text-emerald-400 font-bold">Aktif</strong></span>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900 uppercase font-poppins border-b border-slate-200 pb-2">
          Daftar Artikel {currentCategory.name}
        </h2>

        {categoryArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryArticles.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                onSelect={onSelectArticle}
                isBookmarked={bookmarkedIds.includes(article.id)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-200 p-8 space-y-3">
            <p className="text-slate-600 font-medium">Belum ada berita pada kategori ini.</p>
            <p className="text-xs text-slate-400">Anda dapat menambahkan berita baru melalui Admin Panel.</p>
          </div>
        )}
      </div>
    </div>
  );
};
