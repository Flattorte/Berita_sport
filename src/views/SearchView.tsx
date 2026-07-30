import React from 'react';
import { NewsArticle } from '../types';
import { NewsCard } from '../components/NewsCard';
import { Search, ArrowLeft } from 'lucide-react';

interface SearchViewProps {
  query: string;
  articles: NewsArticle[];
  onSelectArticle: (slug: string) => void;
  onNavigateHome: () => void;
  bookmarkedIds: number[];
  onToggleBookmark: (id: number) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  query,
  articles,
  onSelectArticle,
  onNavigateHome,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const queryLower = query.toLowerCase();
  const searchResults = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(queryLower) ||
      a.snippet.toLowerCase().includes(queryLower) ||
      a.category_name.toLowerCase().includes(queryLower) ||
      a.tags.some((t) => t.toLowerCase().includes(queryLower))
  );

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
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 uppercase">
              HASIL PENCARIAN: "{query}"
            </h1>
            <p className="text-xs text-slate-500">
              Ditemukan <strong className="text-blue-600">{searchResults.length}</strong> berita cocok
            </p>
          </div>
        </div>
      </div>

      {searchResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchResults.map((article) => (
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
          <p className="text-slate-600 font-medium text-sm">
            Tidak ada berita yang cocok dengan kata kunci "{query}".
          </p>
          <p className="text-xs text-slate-400">
            Coba gunakan kata kunci lain seperti "Timnas", "Liga 1", "MotoGP", atau "NBA".
          </p>
        </div>
      )}
    </div>
  );
};
