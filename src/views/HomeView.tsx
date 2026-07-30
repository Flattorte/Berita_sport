import React, { useState } from 'react';
import { Category, NewsArticle } from '../types';
import { NewsCard } from '../components/NewsCard';
import { Flame, TrendingUp, Filter, Eye, Clock, ArrowRight } from 'lucide-react';

interface HomeViewProps {
  articles: NewsArticle[];
  categories: Category[];
  onSelectArticle: (slug: string) => void;
  onSelectCategory: (slug: string) => void;
  bookmarkedIds: number[];
  onToggleBookmark: (id: number) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  articles,
  categories,
  onSelectArticle,
  onSelectCategory,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // Headline article
  const headlineArticle = articles.find((a) => a.is_headline) || articles[0];

  // Secondary top stories (excluding headline)
  const topStories = articles.filter((a) => a.id !== headlineArticle?.id).slice(0, 3);

  // Filtered articles
  const filteredArticles = articles.filter((a) => {
    if (selectedCategoryFilter === 'all') return true;
    return a.category_slug === selectedCategoryFilter;
  });

  // Popular articles (sorted by views_count)
  const popularArticles = [...articles].sort((a, b) => b.views_count - a.views_count).slice(0, 5);

  return (
    <div className="space-y-10 pb-12">
      {/* 1. HERO HEADLINE SECTION */}
      {headlineArticle && (
        <section className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" />
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600 font-poppins">
              HEADLINE UTAMA HARI INI
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Featured Big Card */}
            <div
              onClick={() => onSelectArticle(headlineArticle.slug)}
              className="lg:col-span-7 group cursor-pointer relative overflow-hidden rounded-xl bg-slate-900 aspect-16/10 sm:aspect-16/9 flex flex-col justify-end"
            >
              <img
                src={headlineArticle.image_url}
                alt={headlineArticle.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <div className="relative p-6 z-10 space-y-2">
                <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider inline-block">
                  {headlineArticle.category_name}
                </span>
                <h1 className="text-xl sm:text-2xl font-black text-white leading-tight group-hover:text-amber-300 transition-colors font-poppins">
                  {headlineArticle.title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 font-normal hidden sm:block">
                  {headlineArticle.snippet}
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-300 pt-2 font-medium">
                  <span>{headlineArticle.author_name}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-blue-400" />
                    {headlineArticle.views_count.toLocaleString('id-ID')} Pembaca
                  </span>
                </div>
              </div>
            </div>

            {/* Side 3 Top Stories */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span>BERITA UTAMA LAINNYA</span>
                </h3>
              </div>

              <div className="space-y-3">
                {topStories.map((story) => (
                  <div
                    key={story.id}
                    onClick={() => onSelectArticle(story.slug)}
                    className="flex gap-3 items-center group cursor-pointer p-2.5 rounded-xl hover:bg-blue-50/60 transition-colors border border-transparent hover:border-blue-100"
                  >
                    <div className="w-24 h-20 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      <img
                        src={story.image_url}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-[10px] font-bold text-blue-600 uppercase">
                        {story.category_name}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                        {story.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1 font-normal">
                        {story.snippet}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. CATEGORY FILTER TABS & LATEST NEWS GRID */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight font-poppins uppercase">
              BERITA OLAHRAGA TERKINI
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Update tercepat dari kancah olahraga lokal dan internasional
            </p>
          </div>

          {/* Quick Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setSelectedCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors shrink-0 ${
                selectedCategoryFilter === 'all'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Semua Berita
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategoryFilter(cat.slug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
                  selectedCategoryFilter === cat.slug
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main News Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  onSelect={onSelectArticle}
                  isBookmarked={bookmarkedIds.includes(article.id)}
                  onToggleBookmark={onToggleBookmark}
                />
              ))
            ) : (
              <div className="col-span-2 text-center py-12 bg-white rounded-xl border border-slate-200 p-8">
                <p className="text-slate-500 text-sm">Tidak ada berita pada kategori ini.</p>
              </div>
            )}
          </div>

          {/* Sidebar: Popular Ranking & Trending Tags */}
          <div className="lg:col-span-4 space-y-6">
            {/* Popular Ranking Box */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider font-poppins">
                  BERITA TERPOPULER
                </h3>
              </div>

              <div className="space-y-3">
                {popularArticles.map((pop, idx) => (
                  <div
                    key={pop.id}
                    onClick={() => onSelectArticle(pop.slug)}
                    className="flex gap-3 items-start group cursor-pointer p-2 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-sm shrink-0 shadow-xs ${
                        idx === 0
                          ? 'bg-amber-400 text-slate-950'
                          : idx === 1
                          ? 'bg-slate-300 text-slate-900'
                          : idx === 2
                          ? 'bg-amber-700 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                        {pop.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1">
                        <span className="font-semibold text-blue-600">{pop.category_name}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5">
                          <Eye className="w-3 h-3 text-slate-400" />
                          {pop.views_count.toLocaleString('id-ID')} views
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Tags Box */}
            <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white rounded-xl p-5 shadow-xs space-y-3">
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-amber-300 font-poppins">
                TAGS POPULER OLAHRAGA
              </h3>
              <div className="flex flex-wrap gap-2 pt-1">
                {['#TimnasIndonesia', '#Liga1', '#PialaDunia2026', '#IndonesiaOpen', '#NBAFinals', '#MotoGP', '#M4World', '#BadmintonIndo', '#Mandalika'].map(
                  (tag) => (
                    <button
                      key={tag}
                      onClick={() => onSelectCategory('sepak-bola')}
                      className="text-xs bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white px-3 py-1 rounded-full transition-colors font-medium border border-slate-700/60"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
