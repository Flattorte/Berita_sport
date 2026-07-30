export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export interface Author {
  id: number;
  name: string;
  email: string;
  avatar_url?: string;
  role?: string;
}

export interface Comment {
  id: number;
  article_id: number;
  user_name: string;
  comment_text: string;
  status: 'approved' | 'pending' | 'spam';
  created_at: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  category_id: number;
  category_slug: string;
  category_name: string;
  author_id: number;
  author_name: string;
  image_url: string;
  snippet: string;
  content: string;
  is_headline: boolean;
  is_breaking: boolean;
  views_count: number;
  tags: string[];
  created_at: string;
  updated_at?: string;
}

export interface DashboardStats {
  totalArticles: number;
  totalViews: number;
  totalCategories: number;
  totalComments: number;
  topArticleTitle: string;
  topArticleViews: number;
}

export type ViewPage = 'home' | 'category' | 'detail' | 'search' | 'bookmarks' | 'admin';

export interface RouteState {
  page: ViewPage;
  slug?: string; // article or category slug
  query?: string; // search query
}
