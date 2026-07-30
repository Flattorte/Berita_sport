import React from 'react';
import { NewsArticle, RouteState } from '../types';
import { Zap, ChevronRight } from 'lucide-react';

interface BreakingTickerProps {
  articles: NewsArticle[];
  onSelectArticle: (slug: string) => void;
}

export const BreakingTicker: React.FC<BreakingTickerProps> = ({ articles, onSelectArticle }) => {
  const breakingNews = articles.filter((a) => a.is_breaking || a.is_headline);

  if (breakingNews.length === 0) return null;

  return (
    <div className="bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center overflow-hidden">
        {/* Badge Label */}
        <div className="bg-rose-600 text-white text-xs font-black px-3.5 py-2.5 flex items-center gap-1.5 shrink-0 uppercase tracking-wider shadow-md z-10">
          <Zap className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
          <span>BREAKING</span>
        </div>

        {/* Ticker Headlines */}
        <div className="flex-1 overflow-x-auto whitespace-nowrap scrollbar-none py-2 px-3 flex items-center gap-6">
          {breakingNews.map((article) => (
            <button
              key={article.id}
              onClick={() => onSelectArticle(article.slug)}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-200 hover:text-amber-400 transition-colors group shrink-0"
            >
              <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">
                {article.category_name}
              </span>
              <span className="truncate max-w-md group-hover:underline">{article.title}</span>
              <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-amber-400 transition-transform group-hover:translate-x-0.5" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
