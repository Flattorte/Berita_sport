import React, { useState, useEffect } from 'react';
import { RouteState, NewsArticle, Category } from './types';
import { DEFAULT_CATEGORIES, INITIAL_NEWS } from './data/mockNews';
import { UrlBar } from './components/UrlBar';
import { Header } from './components/Header';
import { BreakingTicker } from './components/BreakingTicker';
import { Footer } from './components/Footer';

// Views
import { HomeView } from './views/HomeView';
import { CategoryView } from './views/CategoryView';
import { DetailView } from './views/DetailView';
import { SearchView } from './views/SearchView';
import { BookmarkView } from './views/BookmarkView';
import { AdminView } from './views/AdminView';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RouteState>({ page: 'home' });
  const [articles, setArticles] = useState<NewsArticle[]>(INITIAL_NEWS);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('sports_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Fetch articles from API
  const loadData = async () => {
    try {
      const resNews = await fetch('/api/news');
      const dataNews = await resNews.json();
      if (dataNews.success && dataNews.data) {
        setArticles(dataNews.data);
      }

      const resCat = await fetch('/api/categories');
      const dataCat = await resCat.json();
      if (dataCat.success && dataCat.data) {
        setCategories(dataCat.data);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Save bookmarks
  const toggleBookmark = (id: number) => {
    const updated = bookmarkedIds.includes(id)
      ? bookmarkedIds.filter((bId) => bId !== id)
      : [...bookmarkedIds, id];

    setBookmarkedIds(updated);
    try {
      localStorage.setItem('sports_bookmarks', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  // Scroll to top on navigation
  const handleNavigate = (newRoute: RouteState) => {
    setCurrentRoute(newRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-poppins selection:bg-blue-600 selection:text-white">
      {/* 1. URL Bar on Top of Page (Requirement: "tampilkan url di atasnya pada masing-masing page") */}
      <UrlBar
        route={currentRoute}
        onNavigateHome={() => handleNavigate({ page: 'home' })}
      />

      {/* 2. Main Navigation Header */}
      <Header
        categories={categories}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        bookmarkCount={bookmarkedIds.length}
      />

      {/* 3. Breaking News Ticker */}
      <BreakingTicker
        articles={articles}
        onSelectArticle={(slug) => handleNavigate({ page: 'detail', slug })}
      />

      {/* 4. Page Content View */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {currentRoute.page === 'home' && (
          <HomeView
            articles={articles}
            categories={categories}
            onSelectArticle={(slug) => handleNavigate({ page: 'detail', slug })}
            onSelectCategory={(slug) => handleNavigate({ page: 'category', slug })}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={toggleBookmark}
          />
        )}

        {currentRoute.page === 'category' && (
          <CategoryView
            categorySlug={currentRoute.slug || 'sepak-bola'}
            categories={categories}
            articles={articles}
            onSelectArticle={(slug) => handleNavigate({ page: 'detail', slug })}
            onNavigateHome={() => handleNavigate({ page: 'home' })}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={toggleBookmark}
          />
        )}

        {currentRoute.page === 'detail' && (
          <DetailView
            articleParam={currentRoute.slug || '1'}
            articles={articles}
            onNavigateHome={() => handleNavigate({ page: 'home' })}
            onSelectCategory={(slug) => handleNavigate({ page: 'category', slug })}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={toggleBookmark}
            onSelectArticle={(slug) => handleNavigate({ page: 'detail', slug })}
          />
        )}

        {currentRoute.page === 'search' && (
          <SearchView
            query={currentRoute.query || ''}
            articles={articles}
            onSelectArticle={(slug) => handleNavigate({ page: 'detail', slug })}
            onNavigateHome={() => handleNavigate({ page: 'home' })}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={toggleBookmark}
          />
        )}

        {currentRoute.page === 'bookmarks' && (
          <BookmarkView
            articles={articles}
            bookmarkedIds={bookmarkedIds}
            onSelectArticle={(slug) => handleNavigate({ page: 'detail', slug })}
            onNavigateHome={() => handleNavigate({ page: 'home' })}
            onToggleBookmark={toggleBookmark}
          />
        )}

        {currentRoute.page === 'admin' && (
          <AdminView
            articles={articles}
            categories={categories}
            onRefreshData={loadData}
            onNavigateHome={() => handleNavigate({ page: 'home' })}
          />
        )}
      </main>

      {/* 5. Footer */}
      <Footer
        categories={categories}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
