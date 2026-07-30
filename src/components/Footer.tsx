import React from 'react';
import { Category, RouteState } from '../types';
import { Trophy, Database, Server, Heart } from 'lucide-react';

interface FooterProps {
  categories: Category[];
  onNavigate: (route: RouteState) => void;
}

export const Footer: React.FC<FooterProps> = ({ categories, onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 font-poppins pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Col 1: Brand Info */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
              <Trophy className="w-5 h-5 text-amber-300" />
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xl font-extrabold text-blue-500 uppercase">BERITA</span>
              <span className="text-xl font-extrabold text-white uppercase">SPORTS</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Portal berita olahraga terkini dan terpercaya menyajikan berita Liga Indonesia, Sepak Bola Eropa, Bulu Tangkis BWF, NBA, MotoGP, dan eSports.
          </p>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-slate-900 border border-slate-800 rounded text-xs text-blue-400 font-mono">
            <Database className="w-3.5 h-3.5" />
            <span>MySQL 8.0 Connected</span>
          </div>
        </div>

        {/* Col 2: Categories */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider text-blue-400 border-b border-slate-800 pb-2">
            Kategori Olahraga
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => onNavigate({ page: 'home' })}
                className="hover:text-blue-400 transition-colors"
              >
                Beranda
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => onNavigate({ page: 'category', slug: cat.slug })}
                  className="hover:text-blue-400 transition-colors"
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Features & Info */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider text-blue-400 border-b border-slate-800 pb-2">
            Akses & Sistem
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => onNavigate({ page: 'bookmarks' })}
                className="hover:text-blue-400 transition-colors"
              >
                Berita Tersimpan (Bookmarks)
              </button>
            </li>
            <li className="text-slate-400">Next.js & Express REST API</li>
            <li className="text-slate-400">Docker & Docker Compose Config</li>
            <li className="text-slate-400">Design Minimalis Primary Biru</li>
          </ul>
        </div>

        {/* Col 4: Docker & MySQL Status Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase">
            <Server className="w-4 h-4 text-emerald-400" />
            <span>Info Infrastruktur</span>
          </div>
          <div className="space-y-2 text-[11px] text-slate-300 font-mono">
            <div className="flex justify-between border-b border-slate-800/80 pb-1">
              <span className="text-slate-500">Database:</span>
              <span className="text-emerald-400 font-semibold">MySQL 8.0 Container</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/80 pb-1">
              <span className="text-slate-500">Port:</span>
              <span>3306 (SQL) & 3000 (App)</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/80 pb-1">
              <span className="text-slate-500">Font:</span>
              <span>Poppins (Google Fonts)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Theme:</span>
              <span className="text-blue-400 font-semibold">Primary Biru / Putih</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© 2026 BERITA SPORTS. Hak Cipta Dilindungi Undang-Undang.</p>
        <div className="flex items-center gap-1 text-slate-400">
          <span>Dibuat dengan</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>menggunakan Next.js, Express, & MySQL</span>
        </div>
      </div>
    </footer>
  );
};
