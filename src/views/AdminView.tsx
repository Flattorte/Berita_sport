import React, { useState, useEffect } from 'react';
import { Category, NewsArticle, DashboardStats, Comment } from '../types';
import {
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  Database,
  Server,
  FileCode,
  Check,
  Copy,
  Eye,
  RefreshCw,
  Search,
  MessageSquare,
  Newspaper,
  Tag,
  Zap,
  ArrowLeft,
  X
} from 'lucide-react';

interface AdminViewProps {
  articles: NewsArticle[];
  categories: Category[];
  onRefreshData: () => void;
  onNavigateHome: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  articles,
  categories,
  onRefreshData,
  onNavigateHome,
}) => {
  const [activeTab, setActiveTab] = useState<'news' | 'categories' | 'comments' | 'mysql_docker'>('news');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [searchFilter, setSearchFilter] = useState('');

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);

  // Form State for News
  const [formTitle, setFormTitle] = useState('');
  const [formCategoryId, setFormCategoryId] = useState<number>(categories[0]?.id || 1);
  const [formAuthorName, setFormAuthorName] = useState('Admin Redaksi');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formSnippet, setFormSnippet] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formIsHeadline, setFormIsHeadline] = useState(false);
  const [formIsBreaking, setFormIsBreaking] = useState(false);
  const [formTags, setFormTags] = useState('Sepakbola,Timnas,Sports');

  // Category Form State
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  // MySQL / Docker Code State
  const [dbFiles, setDbFiles] = useState<{ schemaSql: string; dockerCompose: string; dockerfile: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  // Fetch Dashboard Stats & DB Files
  const loadStatsAndFiles = () => {
    fetch('/api/stats')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setStats(data.data);
      })
      .catch(() => {});

    fetch('/api/db/schema')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setDbFiles(data.data);
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadStatsAndFiles();
  }, [articles]);

  // Open modal for Create
  const openCreateModal = () => {
    setEditingArticle(null);
    setFormTitle('');
    setFormCategoryId(categories[0]?.id || 1);
    setFormAuthorName('Admin Redaksi');
    setFormImageUrl('https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&q=80');
    setFormSnippet('');
    setFormContent('');
    setFormIsHeadline(false);
    setFormIsBreaking(false);
    setFormTags('Sepakbola,Sports,Berita');
    setIsAddModalOpen(true);
  };

  // Open modal for Edit
  const openEditModal = (article: NewsArticle) => {
    setEditingArticle(article);
    setFormTitle(article.title);
    setFormCategoryId(article.category_id);
    setFormAuthorName(article.author_name);
    setFormImageUrl(article.image_url);
    setFormSnippet(article.snippet);
    setFormContent(article.content);
    setFormIsHeadline(article.is_headline);
    setFormIsBreaking(article.is_breaking);
    setFormTags(article.tags ? article.tags.join(', ') : '');
    setIsAddModalOpen(true);
  };

  // Submit News Article
  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      alert('Judul berita wajib diisi!');
      return;
    }

    const payload = {
      title: formTitle.trim(),
      category_id: Number(formCategoryId),
      author_name: formAuthorName.trim() || 'Admin Redaksi',
      image_url: formImageUrl.trim() || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&q=80',
      snippet: formSnippet.trim(),
      content: formContent.trim(),
      is_headline: formIsHeadline,
      is_breaking: formIsBreaking,
      tags: formTags,
    };

    try {
      let res;
      if (editingArticle) {
        // Update
        res = await fetch(`/api/news/${editingArticle.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        // Create
        res = await fetch('/api/news', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(`Gagal menyimpan berita: ${data.message || 'Terjadi kesalahan'}`);
        return;
      }

      setIsAddModalOpen(false);
      setNotificationMessage(editingArticle ? 'Berita berhasil diperbarui!' : `Berita "${data.data.title}" berhasil ditambahkan ke Database!`);
      setTimeout(() => setNotificationMessage(null), 5000);

      await onRefreshData();
      loadStatsAndFiles();
    } catch (err) {
      console.error(err);
      alert('Terjadi kesalahan koneksi saat menyimpan berita.');
    }
  };

  // Delete Article
  const handleDeleteArticle = async (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus berita ini dari database?')) {
      try {
        const res = await fetch(`/api/news/${id}`, { method: 'DELETE' });
        const data = await res.json();
        if (res.ok && data.success) {
          setNotificationMessage('Berita berhasil dihapus dari database.');
          setTimeout(() => setNotificationMessage(null), 4000);
          await onRefreshData();
          loadStatsAndFiles();
        } else {
          alert(data.message || 'Gagal menghapus berita');
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Add Category
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCatName.trim(), description: newCatDesc.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setNewCatName('');
        setNewCatDesc('');
        setNotificationMessage(`Kategori "${data.data.name}" berhasil ditambahkan!`);
        setTimeout(() => setNotificationMessage(null), 4000);
        await onRefreshData();
      } else {
        alert(data.message || 'Gagal menambah kategori');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Copy code helper
  const handleCopyCode = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredNews = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      a.category_name.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12 font-poppins">
      {/* Admin Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-2xl shadow-md">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black uppercase text-white font-poppins">
                  ADMIN PANEL BERITA SPORTS
                </h1>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                  LIVE DATABASE
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Kelola Konten Berita, Input Database, Kategori, Komentar, & Konfigurasi Docker MySQL
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateHome}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Lihat Tampilan User</span>
            </button>
          </div>
        </div>
      </div>

      {/* Notification Toast */}
      {notificationMessage && (
        <div className="bg-emerald-600 text-white font-bold text-xs p-4 rounded-xl shadow-lg flex items-center justify-between animate-fade-in border border-emerald-500">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 bg-emerald-500 rounded-full p-0.5 text-white" />
            <span>{notificationMessage}</span>
          </div>
          <button onClick={() => setNotificationMessage(null)} className="text-white hover:text-emerald-200">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Overview Stats Cards */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Total Berita</span>
              <Newspaper className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-black text-slate-900">{stats.totalArticles}</p>
            <p className="text-[10px] text-slate-400">Artikel aktif di database</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Total Views</span>
              <Eye className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-black text-slate-900">{stats.totalViews.toLocaleString('id-ID')}</p>
            <p className="text-[10px] text-slate-400">Pembaca terakumulasi</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Kategori</span>
              <Tag className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-black text-slate-900">{stats.totalCategories}</p>
            <p className="text-[10px] text-slate-400">Cabang olahraga</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Database Engine</span>
              <Database className="w-4 h-4 text-indigo-600" />
            </div>
            <p className="text-sm font-bold text-slate-900 truncate font-mono">MySQL 8.0</p>
            <p className="text-[10px] text-emerald-600 font-semibold">Docker Ready (3306)</p>
          </div>
        </div>
      )}

      {/* Admin Navigation Tabs */}
      <div className="bg-white rounded-xl border border-slate-200 p-1.5 flex flex-wrap gap-1 shadow-2xs">
        <button
          onClick={() => setActiveTab('news')}
          className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'news'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Newspaper className="w-4 h-4" />
          <span>Kelola Berita ({articles.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('categories')}
          className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'categories'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Kelola Kategori ({categories.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('mysql_docker')}
          className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'mysql_docker'
              ? 'bg-slate-900 text-amber-300 shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Server className="w-4 h-4 text-emerald-400" />
          <span>File Docker & MySQL Schema</span>
        </button>
      </div>

      {/* TAB 1: NEWS MANAGEMENT */}
      {activeTab === 'news' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Cari berita di tabel admin..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <button
              onClick={openCreateModal}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-extrabold flex items-center justify-center gap-2 transition-colors shadow-xs shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Berita Baru</span>
            </button>
          </div>

          {/* News Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200 uppercase tracking-wider">
                  <th className="p-3">ID</th>
                  <th className="p-3">Gambar</th>
                  <th className="p-3">Judul Berita</th>
                  <th className="p-3">Kategori</th>
                  <th className="p-3">Views</th>
                  <th className="p-3">Atribut</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredNews.map((art) => (
                  <tr key={art.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 font-mono font-bold text-slate-500">#{art.id}</td>
                    <td className="p-3">
                      <div className="w-12 h-10 rounded overflow-hidden bg-slate-200 shrink-0">
                        <img src={art.image_url} alt={art.title} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="p-3 max-w-xs">
                      <p className="font-bold text-slate-900 line-clamp-1">{art.title}</p>
                      <p className="text-[10px] text-slate-400 truncate">{art.author_name} • {new Date(art.created_at).toLocaleDateString('id-ID')}</p>
                    </td>
                    <td className="p-3">
                      <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded border border-blue-200 text-[10px]">
                        {art.category_name}
                      </span>
                    </td>
                    <td className="p-3 font-mono font-semibold text-slate-700">
                      {art.views_count.toLocaleString('id-ID')}
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        {art.is_headline && (
                          <span className="bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded text-[9px]">
                            HEADLINE
                          </span>
                        )}
                        {art.is_breaking && (
                          <span className="bg-rose-100 text-rose-800 font-bold px-1.5 py-0.5 rounded text-[9px]">
                            BREAKING
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEditModal(art)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                          title="Edit Berita"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteArticle(art.id)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded"
                          title="Hapus Berita"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: CATEGORIES MANAGEMENT */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Add Category Form */}
          <div className="md:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h3 className="font-bold text-sm text-slate-900 uppercase border-b border-slate-100 pb-2">
              Tambah Kategori Baru
            </h3>
            <form onSubmit={handleAddCategory} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Nama Kategori</label>
                <input
                  type="text"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="Contoh: Otomotif / F1"
                  required
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Deskripsi</label>
                <textarea
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="Deskripsi singkat seputar olahraga ini..."
                  rows={3}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors"
              >
                Simpan Kategori
              </button>
            </form>
          </div>

          {/* Categories List */}
          <div className="md:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 uppercase border-b border-slate-100 pb-2">
              Daftar Kategori Terdaftar ({categories.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map((c) => (
                <div key={c.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{c.name}</span>
                    <span className="font-mono text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded">
                      slug: {c.slug}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MYSQL DATABASE & DOCKER CODE CENTER */}
      {activeTab === 'mysql_docker' && dbFiles && (
        <div className="space-y-6">
          <div className="bg-slate-900 text-slate-200 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <Database className="w-6 h-6 text-emerald-400" />
                <div>
                  <h3 className="text-lg font-black text-white uppercase font-mono">
                    MySQL Schema (`schema.sql`)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Struktur tabel database MySQL untuk export atau instalasi Docker
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleCopyCode(dbFiles.schemaSql, 'schema')}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded flex items-center gap-1.5 transition-colors"
              >
                {copiedCode === 'schema' ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copiedCode === 'schema' ? 'Tersalin!' : 'Salin SQL'}</span>
              </button>
            </div>

            <pre className="bg-slate-950 p-4 rounded-xl text-xs font-mono text-emerald-400 overflow-x-auto max-h-80 border border-slate-800">
              <code>{dbFiles.schemaSql}</code>
            </pre>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* docker-compose.yml */}
            <div className="bg-slate-900 text-slate-200 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-md">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-400" />
                  <h3 className="text-sm font-bold text-white uppercase font-mono">
                    `docker-compose.yml`
                  </h3>
                </div>
                <button
                  onClick={() => handleCopyCode(dbFiles.dockerCompose, 'compose')}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-blue-600 text-white text-[11px] font-bold rounded flex items-center gap-1 transition-colors"
                >
                  {copiedCode === 'compose' ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Salin</span>
                </button>
              </div>
              <pre className="bg-slate-950 p-3 rounded-xl text-[11px] font-mono text-blue-300 overflow-x-auto max-h-60 border border-slate-800">
                <code>{dbFiles.dockerCompose}</code>
              </pre>
            </div>

            {/* Dockerfile */}
            <div className="bg-slate-900 text-slate-200 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-md">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-amber-400" />
                  <h3 className="text-sm font-bold text-white uppercase font-mono">
                    `Dockerfile`
                  </h3>
                </div>
                <button
                  onClick={() => handleCopyCode(dbFiles.dockerfile, 'dockerfile')}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-blue-600 text-white text-[11px] font-bold rounded flex items-center gap-1 transition-colors"
                >
                  {copiedCode === 'dockerfile' ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Salin</span>
                </button>
              </div>
              <pre className="bg-slate-950 p-3 rounded-xl text-[11px] font-mono text-amber-300 overflow-x-auto max-h-60 border border-slate-800">
                <code>{dbFiles.dockerfile}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900 uppercase">
                {editingArticle ? 'Edit Berita Sports' : 'Input Berita Baru ke Database'}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 hover:bg-slate-100 rounded text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveArticle} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Judul Berita</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Judul utama berita..."
                  required
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Kategori Olahraga</label>
                  <select
                    value={formCategoryId}
                    onChange={(e) => setFormCategoryId(Number(e.target.value))}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none font-medium"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Nama Penulis / Jurnalis</label>
                  <input
                    type="text"
                    value={formAuthorName}
                    onChange={(e) => setFormAuthorName(e.target.value)}
                    placeholder="Nama Jurnalis..."
                    required
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">URL Gambar Header</label>
                <input
                  type="text"
                  value={formImageUrl}
                  onChange={(e) => setFormImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/... (opsional)"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Ringkasan Berita (Snippet)</label>
                <textarea
                  value={formSnippet}
                  onChange={(e) => setFormSnippet(e.target.value)}
                  placeholder="Ringkasan 1-2 kalimat (opsional - otomatis terisi jika kosong)..."
                  rows={2}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Isi Lengkap Berita</label>
                <textarea
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="Gunakan baris baru ganda untuk memisahkan paragraf..."
                  rows={6}
                  required
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none font-sans"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Tags (Pisahkan koma)</label>
                <input
                  type="text"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  placeholder="Timnas, PialaDunia, Liga1"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsHeadline}
                    onChange={(e) => setFormIsHeadline(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span>Jadikan Headline Utama</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsBreaking}
                    onChange={(e) => setFormIsBreaking(e.target.checked)}
                    className="w-4 h-4 text-rose-600 rounded"
                  />
                  <span>Breaking News Ticker</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs"
                >
                  {editingArticle ? 'Simpan Perubahan' : 'Input ke Database'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
