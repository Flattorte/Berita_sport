import React from 'react';
import { NewsArticle } from '../types';
import { Eye, Clock, Bookmark, BookmarkCheck } from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
  onSelect: (slug: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: number) => void;
  variant?: 'standard' | 'compact' | 'featured';
}

export const NewsCard: React.FC<NewsCardProps> = ({
  article,
  onSelect,
  isBookmarked,
  onToggleBookmark,
  variant = 'standard',
}) => {
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  if (variant === 'compact') {
    return (
      <div className="flex gap-3 items-center group cursor-pointer py-2.5 border-b border-slate-100 last:border-b-0 hover:bg-slate-50/80 p-2 rounded-lg transition-colors">
        <div
          onClick={() => onSelect(article.slug)}
          className="w-20 h-20 rounded-lg overflow-hidden bg-slate-200 shrink-0 relative"
        >
          <img
            src={article.image_url}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wide text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
            {article.category_name}
          </span>
          <h4
            onClick={() => onSelect(article.slug)}
            className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 mt-1 leading-snug"
          >
            {article.title}
          </h4>
          <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1.5">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              {formatDate(article.created_at)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3 text-slate-400" />
              {article.views_count.toLocaleString('id-ID')}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group">
      {/* Thumbnail Image */}
      <div
        onClick={() => onSelect(article.slug)}
        className="relative aspect-video overflow-hidden bg-slate-100 cursor-pointer"
      >
        <img
          src={article.image_url}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-blue-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-sm uppercase tracking-wider">
            {article.category_name}
          </span>
          {article.is_breaking && (
            <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm uppercase animate-pulse">
              HOT
            </span>
          )}
        </div>

        {/* Bookmark Action */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(article.id);
          }}
          className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white text-slate-700 hover:text-blue-600 rounded-full shadow-sm backdrop-blur-xs transition-colors"
          title={isBookmarked ? 'Hapus Bookmark' : 'Simpan Berita'}
        >
          {isBookmarked ? (
            <BookmarkCheck className="w-4 h-4 text-blue-600 fill-blue-600" />
          ) : (
            <Bookmark className="w-4 h-4 text-slate-600" />
          )}
        </button>
      </div>

      {/* Article Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3
            onClick={() => onSelect(article.slug)}
            className="font-bold text-base text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {article.title}
          </h3>
          <p className="text-slate-600 text-xs mt-2 line-clamp-2 leading-relaxed">
            {article.snippet}
          </p>
        </div>

        {/* Footer Meta */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
          <span className="text-slate-700 font-semibold text-[11px]">
            {article.author_name}
          </span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {formatDate(article.created_at)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              {article.views_count.toLocaleString('id-ID')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
