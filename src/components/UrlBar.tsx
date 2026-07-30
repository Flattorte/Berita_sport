import React, { useState } from 'react';
import { RouteState } from '../types';
import { Globe, Copy, Check, ArrowLeft, RotateCw } from 'lucide-react';

interface UrlBarProps {
  route: RouteState;
  onNavigateHome: () => void;
}

export const UrlBar: React.FC<UrlBarProps> = ({ route, onNavigateHome }) => {
  const [copied, setCopied] = useState(false);

  // Construct URL string based on current route
  const getConstructedUrl = (): string => {
    const baseUrl = 'https://beritasports.com';
    switch (route.page) {
      case 'home':
        return `${baseUrl}/`;
      case 'category':
        return `${baseUrl}/kategori/${route.slug || 'sepak-bola'}`;
      case 'detail':
        return `${baseUrl}/berita/${route.slug || '1'}`;
      case 'search':
        return `${baseUrl}/pencarian?q=${encodeURIComponent(route.query || '')}`;
      case 'bookmarks':
        return `${baseUrl}/berita-tersimpan`;
      case 'admin':
        return `${baseUrl}/admin/dashboard`;
      default:
        return `${baseUrl}/`;
    }
  };

  const currentUrl = getConstructedUrl();

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 text-slate-200 border-b border-slate-800 text-xs py-2 px-4 shadow-inner sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Navigation Controls & Icon */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onNavigateHome}
            title="Kembali ke Beranda"
            className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => window.location.reload()}
            title="Refresh Halaman"
            className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors hidden sm:block"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-1.5 bg-blue-900/60 text-blue-300 px-2 py-0.5 rounded font-mono text-[11px] font-semibold border border-blue-700/50">
            <Globe className="w-3 h-3 text-blue-400 animate-pulse" />
            <span>URL PATH:</span>
          </div>
        </div>

        {/* URL Display Input Box */}
        <div className="flex-1 max-w-3xl bg-slate-950 border border-slate-800 rounded px-3 py-1 flex items-center gap-2 overflow-hidden group hover:border-blue-500/50 transition-colors">
          <span className="text-emerald-400 text-[10px] font-mono px-1 bg-emerald-950/60 border border-emerald-800/40 rounded shrink-0">
            HTTPS 200 OK
          </span>
          <span className="font-mono text-slate-300 truncate select-all text-xs font-medium">
            {currentUrl}
          </span>
        </div>

        {/* Copy URL Button */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white px-2.5 py-1 rounded text-xs transition-colors shrink-0 font-medium"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Salin URL</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
