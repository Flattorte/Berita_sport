import express from 'express';
import path from 'path';
import fs from 'fs';
import mysql from 'mysql2/promise';
import { createServer as createViteServer } from 'vite';
import { DEFAULT_CATEGORIES, INITIAL_NEWS, INITIAL_COMMENTS } from './src/data/mockNews.js';
import { Category, NewsArticle, Comment, DashboardStats } from './src/types.js';

// In-Memory & Persistent File Database Store for live preview & full CRUD
const DATA_FILE = path.join(process.cwd(), 'data_store.json');

function loadDbFromDisk() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed.news && Array.isArray(parsed.news)) newsStore = parsed.news;
      if (parsed.categories && Array.isArray(parsed.categories)) categoriesStore = parsed.categories;
      if (parsed.comments && Array.isArray(parsed.comments)) commentsStore = parsed.comments;
    }
  } catch (err) {
    console.error('Error loading data_store.json:', err);
  }
}

function saveDbToDisk() {
  try {
    const data = {
      news: newsStore,
      categories: categoriesStore,
      comments: commentsStore,
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving data_store.json:', err);
  }
}

let categoriesStore: Category[] = [...DEFAULT_CATEGORIES];
let newsStore: NewsArticle[] = [...INITIAL_NEWS];
let commentsStore: Comment[] = [...INITIAL_COMMENTS];

// Load persisted data on server boot
loadDbFromDisk();

// MySQL Connection Pool Variable
let mysqlPool: mysql.Pool | null = null;
let isMysqlConnected = false;

// Initialize MySQL Connection & Sync with Database Tables (phpMyAdmin)
async function initMySQL() {
  const host = process.env.MYSQL_HOST || process.env.DB_HOST || 'mysql_db';
  const port = Number(process.env.MYSQL_PORT || 3306);
  const user = process.env.MYSQL_USER || process.env.DB_USER || 'root';
  const password = process.env.MYSQL_PASSWORD || process.env.DB_PASSWORD || 'root_sports_secret';
  const database = process.env.MYSQL_DATABASE || process.env.DB_NAME || 'berita_sports_db';

  try {
    const pool = mysql.createPool({
      host,
      port,
      user,
      password,
      database,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 3000
    });

    const conn = await pool.getConnection();
    console.log(`✅ MySQL Database Connected Successfully! (${database} @ ${host}:${port})`);
    conn.release();
    mysqlPool = pool;
    isMysqlConnected = true;

    // Auto sync current Categories & News into MySQL
    await syncAllToMySQL();
  } catch (err) {
    isMysqlConnected = false;
    mysqlPool = null;
    console.log(`ℹ️ MySQL connection standby (Host: ${host}). Data persists in local data_store.json and will sync to MySQL on Docker deployment.`);
  }
}

// Sync categories, news, authors, teams, matches, comments, subscribers & admin_users to MySQL tables
async function syncAllToMySQL() {
  if (!mysqlPool) return;
  try {
    // Ensure all 8 tables exist in MySQL
    await mysqlPool.execute(`
      CREATE TABLE IF NOT EXISTS \`authors\` (
        \`id\` INT AUTO_INCREMENT PRIMARY KEY,
        \`name\` VARCHAR(100) NOT NULL,
        \`email\` VARCHAR(100) UNIQUE NOT NULL,
        \`avatar_url\` VARCHAR(255) DEFAULT 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        \`role\` VARCHAR(50) DEFAULT 'Editor Olahraga',
        \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.execute(`
      CREATE TABLE IF NOT EXISTS \`categories\` (
        \`id\` INT AUTO_INCREMENT PRIMARY KEY,
        \`name\` VARCHAR(50) NOT NULL,
        \`slug\` VARCHAR(50) UNIQUE NOT NULL,
        \`description\` VARCHAR(255),
        \`icon\` VARCHAR(50) DEFAULT 'Trophy',
        \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.execute(`
      CREATE TABLE IF NOT EXISTS \`teams\` (
        \`id\` INT AUTO_INCREMENT PRIMARY KEY,
        \`name\` VARCHAR(100) NOT NULL,
        \`short_name\` VARCHAR(20) NOT NULL,
        \`category_id\` INT NOT NULL,
        \`logo_url\` VARCHAR(255),
        \`stadium\` VARCHAR(100),
        \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.execute(`
      CREATE TABLE IF NOT EXISTS \`matches\` (
        \`id\` INT AUTO_INCREMENT PRIMARY KEY,
        \`category_id\` INT NOT NULL,
        \`home_team_id\` INT NOT NULL,
        \`away_team_id\` INT NOT NULL,
        \`home_score\` INT DEFAULT 0,
        \`away_score\` INT DEFAULT 0,
        \`match_date\` DATETIME NOT NULL,
        \`status\` ENUM('scheduled', 'live', 'finished') DEFAULT 'scheduled',
        \`tournament_name\` VARCHAR(100) DEFAULT 'Liga Utama',
        \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON DELETE CASCADE,
        FOREIGN KEY (\`home_team_id\`) REFERENCES \`teams\`(\`id\`) ON DELETE CASCADE,
        FOREIGN KEY (\`away_team_id\`) REFERENCES \`teams\`(\`id\`) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.execute(`
      CREATE TABLE IF NOT EXISTS \`news_articles\` (
        \`id\` INT AUTO_INCREMENT PRIMARY KEY,
        \`title\` VARCHAR(255) NOT NULL,
        \`slug\` VARCHAR(255) UNIQUE NOT NULL,
        \`category_id\` INT NOT NULL,
        \`category_slug\` VARCHAR(50) NOT NULL,
        \`category_name\` VARCHAR(50) NOT NULL,
        \`author_id\` INT NOT NULL DEFAULT 1,
        \`author_name\` VARCHAR(100) NOT NULL DEFAULT 'Budi Santoso',
        \`image_url\` TEXT NOT NULL,
        \`snippet\` TEXT NOT NULL,
        \`content\` LONGTEXT NOT NULL,
        \`is_headline\` TINYINT(1) DEFAULT 0,
        \`is_breaking\` TINYINT(1) DEFAULT 0,
        \`views_count\` INT DEFAULT 0,
        \`tags\` VARCHAR(255) DEFAULT 'Sepakbola,Timnas,Liga1',
        \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
        \`updated_at\` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.execute(`
      CREATE TABLE IF NOT EXISTS \`comments\` (
        \`id\` INT AUTO_INCREMENT PRIMARY KEY,
        \`article_id\` INT NOT NULL,
        \`user_name\` VARCHAR(100) NOT NULL,
        \`comment_text\` TEXT NOT NULL,
        \`status\` ENUM('approved', 'pending', 'spam') DEFAULT 'approved',
        \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (\`article_id\`) REFERENCES \`news_articles\`(\`id\`) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.execute(`
      CREATE TABLE IF NOT EXISTS \`subscribers\` (
        \`id\` INT AUTO_INCREMENT PRIMARY KEY,
        \`email\` VARCHAR(100) UNIQUE NOT NULL,
        \`full_name\` VARCHAR(100),
        \`favorite_category_id\` INT,
        \`subscribed_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (\`favorite_category_id\`) REFERENCES \`categories\`(\`id\`) ON DELETE SET NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.execute(`
      CREATE TABLE IF NOT EXISTS \`admin_users\` (
        \`id\` INT AUTO_INCREMENT PRIMARY KEY,
        \`username\` VARCHAR(50) UNIQUE NOT NULL,
        \`password_hash\` VARCHAR(255) NOT NULL,
        \`name\` VARCHAR(100) NOT NULL,
        \`email\` VARCHAR(100) NOT NULL,
        \`role\` VARCHAR(20) DEFAULT 'SUPER_ADMIN',
        \`last_login\` DATETIME DEFAULT NULL,
        \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 1. Sync Categories table
    for (const cat of categoriesStore) {
      await mysqlPool.execute(
        `INSERT INTO categories (id, name, slug, description, icon) 
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE name=VALUES(name), slug=VALUES(slug), description=VALUES(description), icon=VALUES(icon)`,
        [cat.id, cat.name, cat.slug, cat.description || '', cat.icon || 'Trophy']
      );
    }

    // 2. Sync News Articles table
    for (const article of newsStore) {
      const tagsStr = Array.isArray(article.tags) ? article.tags.join(',') : String(article.tags || '');
      await mysqlPool.execute(
        `INSERT INTO news_articles 
         (id, title, slug, category_id, category_slug, category_name, author_id, author_name, image_url, snippet, content, is_headline, is_breaking, views_count, tags, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
         ON DUPLICATE KEY UPDATE 
         title=VALUES(title), category_id=VALUES(category_id), category_slug=VALUES(category_slug), 
         category_name=VALUES(category_name), author_name=VALUES(author_name), image_url=VALUES(image_url),
         snippet=VALUES(snippet), content=VALUES(content), is_headline=VALUES(is_headline),
         is_breaking=VALUES(is_breaking), tags=VALUES(tags)`,
        [
          article.id,
          article.title,
          article.slug,
          article.category_id,
          article.category_slug,
          article.category_name,
          article.author_id || 1,
          article.author_name || 'Admin Redaksi',
          article.image_url,
          article.snippet,
          article.content,
          article.is_headline ? 1 : 0,
          article.is_breaking ? 1 : 0,
          article.views_count || 1,
          tagsStr
        ]
      );
    }
  } catch (err) {
    console.error('Error syncing to MySQL:', err);
  }
}

// Save single news article to MySQL
async function saveNewsToMySQL(article: NewsArticle) {
  if (!mysqlPool) return;
  try {
    // Ensure category exists first in MySQL categories table
    await mysqlPool.execute(
      `INSERT INTO categories (id, name, slug, description, icon) 
       VALUES (?, ?, ?, ?, ?) 
       ON DUPLICATE KEY UPDATE name=VALUES(name), slug=VALUES(slug)`,
      [article.category_id, article.category_name, article.category_slug, `Kategori ${article.category_name}`, 'Trophy']
    );

    const tagsStr = Array.isArray(article.tags) ? article.tags.join(',') : String(article.tags || '');
    await mysqlPool.execute(
      `INSERT INTO news_articles 
       (id, title, slug, category_id, category_slug, category_name, author_id, author_name, image_url, snippet, content, is_headline, is_breaking, views_count, tags, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
       ON DUPLICATE KEY UPDATE 
       title=VALUES(title), category_id=VALUES(category_id), category_slug=VALUES(category_slug), 
       category_name=VALUES(category_name), author_name=VALUES(author_name), image_url=VALUES(image_url),
       snippet=VALUES(snippet), content=VALUES(content), is_headline=VALUES(is_headline),
       is_breaking=VALUES(is_breaking), tags=VALUES(tags)`,
      [
        article.id,
        article.title,
        article.slug,
        article.category_id,
        article.category_slug,
        article.category_name,
        article.author_id || 1,
        article.author_name || 'Admin Redaksi',
        article.image_url,
        article.snippet,
        article.content,
        article.is_headline ? 1 : 0,
        article.is_breaking ? 1 : 0,
        article.views_count || 1,
        tagsStr
      ]
    );
  } catch (err) {
    console.error('MySQL save news error:', err);
  }
}

// Delete news article from MySQL
async function deleteNewsFromMySQL(id: number) {
  if (!mysqlPool) return;
  try {
    await mysqlPool.execute(`DELETE FROM news_articles WHERE id = ?`, [id]);
  } catch (err) {
    console.error('MySQL delete news error:', err);
  }
}

// Save single category to MySQL
async function saveCategoryToMySQL(cat: Category) {
  if (!mysqlPool) return;
  try {
    await mysqlPool.execute(
      `INSERT INTO categories (id, name, slug, description, icon) 
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE name=VALUES(name), slug=VALUES(slug), description=VALUES(description)`,
      [cat.id, cat.name, cat.slug, cat.description || '', cat.icon || 'Trophy']
    );
  } catch (err) {
    console.error('MySQL save category error:', err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize MySQL database connection (if available)
  await initMySQL();

  app.use(express.json());

  // -------------------------------------------------------------
  // REST API ENDPOINTS
  // -------------------------------------------------------------

  // 1. Health & Database Info
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'BERITA SPORTS Express API',
      mysqlHost: process.env.MYSQL_HOST || 'localhost',
      mysqlDatabase: process.env.MYSQL_DATABASE || 'berita_sports_db',
      dockerMode: process.env.NODE_ENV === 'production' ? 'Docker Production Container' : 'Development Live Sandbox',
      totalArticles: newsStore.length
    });
  });

  // 2. Get All News Articles / Filter / Search
  app.get('/api/news', (req, res) => {
    const { category, q, headline, breaking, sort } = req.query;

    let result = [...newsStore];

    if (category) {
      const catSlug = String(category).toLowerCase();
      result = result.filter(n => n.category_slug.toLowerCase() === catSlug);
    }

    if (headline === 'true') {
      result = result.filter(n => n.is_headline);
    }

    if (breaking === 'true') {
      result = result.filter(n => n.is_breaking);
    }

    if (q) {
      const queryStr = String(q).toLowerCase();
      result = result.filter(n =>
        n.title.toLowerCase().includes(queryStr) ||
        n.snippet.toLowerCase().includes(queryStr) ||
        n.tags.some(t => t.toLowerCase().includes(queryStr))
      );
    }

    // Sorting
    if (sort === 'popular') {
      result.sort((a, b) => b.views_count - a.views_count);
    } else {
      // Default latest
      result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }

    res.json({
      success: true,
      count: result.length,
      data: result
    });
  });

  // 3. Get Single Article by ID or Slug
  app.get('/api/news/:param', (req, res) => {
    const param = req.params.param;
    const article = newsStore.find(n => String(n.id) === param || n.slug === param);

    if (!article) {
      return res.status(404).json({ success: false, message: 'Berita tidak ditemukan' });
    }

    // Increment view count
    article.views_count += 1;

    res.json({
      success: true,
      data: article
    });
  });

  // 4. Create News Article (Admin)
  app.post('/api/news', (req, res) => {
    const { title, category_id, image_url, snippet, content, is_headline, is_breaking, author_name, tags } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: 'Judul berita wajib diisi' });
    }

    const finalContent = (content && content.trim()) || (snippet && snippet.trim()) || `Berita olahraga terbaru mengenai ${title.trim()}. Laporan mendalam dan update terkini dari arena olahraga.`;
    const finalSnippet = (snippet && snippet.trim()) || (finalContent.length > 150 ? finalContent.slice(0, 147) + '...' : finalContent);

    const catObj = categoriesStore.find(c => c.id === Number(category_id)) || categoriesStore[0];
    const newId = newsStore.length > 0 ? Math.max(...newsStore.map(n => n.id)) + 1 : 1;

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-') + '-' + Date.now().toString().slice(-4);

    const tagList = Array.isArray(tags)
      ? tags
      : (tags || 'Sports,Olahraga,Berita').split(',').map((t: string) => t.trim()).filter(Boolean);

    const newArticle: NewsArticle = {
      id: newId,
      title: title.trim(),
      slug,
      category_id: catObj.id,
      category_slug: catObj.slug,
      category_name: catObj.name,
      author_id: 1,
      author_name: (author_name && author_name.trim()) || 'Admin Redaksi',
      image_url: (image_url && image_url.trim()) || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&q=80',
      snippet: finalSnippet,
      content: finalContent,
      is_headline: Boolean(is_headline),
      is_breaking: Boolean(is_breaking),
      views_count: 1,
      tags: tagList,
      created_at: new Date().toISOString()
    };

    // If marked as headline, unmark existing headlines
    if (newArticle.is_headline) {
      newsStore.forEach(n => { n.is_headline = false; });
    }

    newsStore.unshift(newArticle);
    saveDbToDisk();
    saveNewsToMySQL(newArticle).catch(err => console.error(err));

    res.status(201).json({
      success: true,
      message: 'Berita berhasil dipublikasikan dan tersimpan di Database!',
      data: newArticle
    });
  });

  // 5. Update News Article (Admin)
  app.put('/api/news/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = newsStore.findIndex(n => n.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Berita tidak ditemukan' });
    }

    const { title, category_id, image_url, snippet, content, is_headline, is_breaking, author_name, tags } = req.body;

    const catObj = categoriesStore.find(c => c.id === Number(category_id)) || categoriesStore[0];

    const tagList = Array.isArray(tags)
      ? tags
      : typeof tags === 'string'
      ? tags.split(',').map(t => t.trim())
      : newsStore[index].tags;

    if (is_headline) {
      newsStore.forEach(n => { n.is_headline = false; });
    }

    newsStore[index] = {
      ...newsStore[index],
      title: title ? title.trim() : newsStore[index].title,
      category_id: catObj.id,
      category_slug: catObj.slug,
      category_name: catObj.name,
      author_name: author_name ? author_name.trim() : newsStore[index].author_name,
      image_url: image_url ? image_url.trim() : newsStore[index].image_url,
      snippet: snippet ? snippet.trim() : newsStore[index].snippet,
      content: content ? content.trim() : newsStore[index].content,
      is_headline: is_headline !== undefined ? Boolean(is_headline) : newsStore[index].is_headline,
      is_breaking: is_breaking !== undefined ? Boolean(is_breaking) : newsStore[index].is_breaking,
      tags: tagList,
      updated_at: new Date().toISOString()
    };

    saveDbToDisk();
    saveNewsToMySQL(newsStore[index]).catch(err => console.error(err));

    res.json({
      success: true,
      message: 'Berita berhasil diperbarui',
      data: newsStore[index]
    });
  });

  // 6. Delete News Article (Admin)
  app.delete('/api/news/:id', (req, res) => {
    const id = Number(req.params.id);
    const initialLen = newsStore.length;
    newsStore = newsStore.filter(n => n.id !== id);

    if (newsStore.length === initialLen) {
      return res.status(404).json({ success: false, message: 'Berita tidak ditemukan' });
    }

    // Delete associated comments
    commentsStore = commentsStore.filter(c => c.article_id !== id);
    saveDbToDisk();
    deleteNewsFromMySQL(id).catch(err => console.error(err));

    res.json({
      success: true,
      message: 'Berita berhasil dihapus dari database'
    });
  });

  // 7. Categories API
  app.get('/api/categories', (req, res) => {
    res.json({
      success: true,
      data: categoriesStore
    });
  });

  app.post('/api/categories', (req, res) => {
    const { name, description, icon } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Nama kategori wajib diisi' });
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const newCat: Category = {
      id: categoriesStore.length > 0 ? Math.max(...categoriesStore.map(c => c.id)) + 1 : 1,
      name,
      slug,
      description: description || `Berita olahraga ${name}`,
      icon: icon || 'Trophy'
    };

    categoriesStore.push(newCat);
    saveDbToDisk();
    saveCategoryToMySQL(newCat).catch(err => console.error(err));
    res.status(201).json({ success: true, data: newCat });
  });

  // 8. Comments API
  app.get('/api/comments', (req, res) => {
    const { article_id } = req.query;
    let list = [...commentsStore];

    if (article_id) {
      list = list.filter(c => c.article_id === Number(article_id));
    }

    res.json({ success: true, data: list });
  });

  app.post('/api/comments', (req, res) => {
    const { article_id, user_name, comment_text } = req.body;
    if (!article_id || !user_name || !comment_text) {
      return res.status(400).json({ success: false, message: 'Semua field komentar wajib diisi' });
    }

    const newComment: Comment = {
      id: commentsStore.length > 0 ? Math.max(...commentsStore.map(c => c.id)) + 1 : 1,
      article_id: Number(article_id),
      user_name: user_name.trim(),
      comment_text: comment_text.trim(),
      status: 'approved',
      created_at: new Date().toISOString()
    };

    commentsStore.unshift(newComment);
    saveDbToDisk();
    res.status(201).json({ success: true, data: newComment });
  });

  app.delete('/api/comments/:id', (req, res) => {
    const id = Number(req.params.id);
    commentsStore = commentsStore.filter(c => c.id !== id);
    saveDbToDisk();
    res.json({ success: true, message: 'Komentar berhasil dihapus' });
  });

  // 9. Dashboard Stats API (Admin)
  app.get('/api/stats', (req, res) => {
    const totalArticles = newsStore.length;
    const totalViews = newsStore.reduce((sum, item) => sum + item.views_count, 0);
    const totalCategories = categoriesStore.length;
    const totalComments = commentsStore.length;

    const topArticle = [...newsStore].sort((a, b) => b.views_count - a.views_count)[0];

    const stats: DashboardStats = {
      totalArticles,
      totalViews,
      totalCategories,
      totalComments,
      topArticleTitle: topArticle ? topArticle.title : 'Belum Ada',
      topArticleViews: topArticle ? topArticle.views_count : 0
    };

    res.json({ success: true, data: stats });
  });

  // 10. Database Schema & Docker Files Inspector Endpoint
  app.get('/api/db/schema', (req, res) => {
    try {
      const schemaPath = path.join(process.cwd(), 'schema.sql');
      const composePath = path.join(process.cwd(), 'docker-compose.yml');
      const dockerfilePath = path.join(process.cwd(), 'Dockerfile');

      const schemaSql = fs.existsSync(schemaPath) ? fs.readFileSync(schemaPath, 'utf-8') : '-- schema.sql not found';
      const dockerCompose = fs.existsSync(composePath) ? fs.readFileSync(composePath, 'utf-8') : '# docker-compose.yml not found';
      const dockerfile = fs.existsSync(dockerfilePath) ? fs.readFileSync(dockerfilePath, 'utf-8') : '# Dockerfile not found';

      res.json({
        success: true,
        data: {
          schemaSql,
          dockerCompose,
          dockerfile,
          databaseName: 'berita_sports_db',
          tables: ['categories', 'news_articles', 'comments', 'authors', 'admin_users']
        }
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // -------------------------------------------------------------
  // VITE DEVELOPMENT MIDDLEWARE / PRODUCTION STATIC SERVING
  // -------------------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[BERITA SPORTS] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
