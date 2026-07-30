import React, { useState } from 'react';
import { Category, RouteState } from '../types';
import { Search, Bookmark, ShieldCheck, Trophy, Menu, X, Flame } from 'lucide-react';

interface HeaderProps {
  categories: Category[];
  currentRoute: RouteState;
  onNavigate: (route: RouteState) => void;
  bookmarkCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  categories,
  currentRoute,
  onNavigate,
  bookmarkCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate({ page: 'search', query: searchQuery.trim() });
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-[33px] z-30 shadow-xs">
      {/* Top Banner Row */}
      <div className="bg-blue-700 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <span className="bg-white text-blue-700 font-bold px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">
              OFFICIAL
            </span>
            <span className="hidden sm:inline">Portal Berita Olahraga Terpercaya Indonesia & Internasional</span>
            <span className="sm:hidden">Berita Olahraga Terkini</span>
          </div>
          <div className="flex items-center gap-4 text-slate-100">
            <button
              onClick={() => onNavigate({ page: 'admin' })}
              className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold transition-all ${
                currentRoute.page === 'admin'
                  ? 'bg-amber-400 text-slate-900 shadow-xs'
                  : 'bg-blue-800 hover:bg-blue-900 text-white border border-blue-500/50'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>ADMIN PANEL</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate({ page: 'home' })}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-extrabold text-xl shadow-md group-hover:bg-blue-700 transition-colors">
            <Trophy className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-black tracking-tight text-blue-700 uppercase font-poppins">
                BERITA
              </span>
              <span className="text-2xl font-black tracking-tight text-slate-900 uppercase font-poppins">
                SPORTS
              </span>
            </div>
            <p className="text-[11px] text-slate-500 tracking-wider uppercase font-semibold font-poppins">
              Akurat • Tajam • Terdepan
            </p>
          </div>
        </button>

        {/* Search Bar (Desktop) */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md relative mx-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari berita Timnas, Liga 1, NBA, MotoGP..."
            className="w-full pl-9 pr-20 py-2 text-sm bg-slate-100 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <button
            type="submit"
            className="absolute right-1 top-1 bottom-1 px-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-full transition-colors"
          >
            Cari
          </button>
        </form>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Saved Articles Bookmark Button */}
          <button
            onClick={() => onNavigate({ page: 'bookmarks' })}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentRoute.page === 'bookmarks'
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
            title="Berita Tersimpan"
          >
            <div className="relative">
              <Bookmark className="w-4 h-4 text-blue-600" />
              {bookmarkCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {bookmarkCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Tersimpan</span>
          </button>

          {/* Admin Switcher Mobile & Desktop */}
          <button
            onClick={() => onNavigate({ page: 'admin' })}
            className="hidden sm:flex items-center gap-1.5 bg-slate-900 text-white hover:bg-slate-800 px-3 py-2 rounded-lg text-xs font-bold transition-all shadow-xs"
          >
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>Mode Admin</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:bg-slate-100 rounded-lg md:hidden"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Category Navigation Bar (Desktop) */}
      <nav className="bg-slate-900 text-white border-t border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <ul className="flex items-center space-x-1 overflow-x-auto text-sm font-medium py-1 scrollbar-none">
            <li>
              <button
                onClick={() => onNavigate({ page: 'home' })}
                className={`px-3.5 py-2.5 rounded-md transition-colors flex items-center gap-1.5 ${
                  currentRoute.page === 'home'
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Beranda</span>
              </button>
            </li>
            {categories.map((cat) => {
              const isActive = currentRoute.page === 'category' && currentRoute.slug === cat.slug;
              return (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate({ page: 'category', slug: cat.slug })}
                    className={`px-3.5 py-2.5 rounded-md transition-colors font-medium ${
                      isActive
                        ? 'bg-blue-600 text-white font-bold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {cat.name}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="text-xs text-slate-400 font-mono hidden lg:block">
            MySQL DB Connected
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 text-white border-t border-slate-800 p-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berita olahraga..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </form>

          <div className="space-y-1">
            <button
              onClick={() => {
                onNavigate({ page: 'home' });
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-md font-medium text-sm ${
                currentRoute.page === 'home' ? 'bg-blue-600 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              Beranda Utama
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  onNavigate({ page: 'category', slug: cat.slug });
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-md font-medium text-sm ${
                  currentRoute.page === 'category' && currentRoute.slug === cat.slug
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate({ page: 'admin' });
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2.5 rounded-md font-bold text-sm bg-amber-500 text-slate-950 mt-2 flex items-center justify-between"
            >
              <span>Admin Panel (Database)</span>
              <ShieldCheck className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
