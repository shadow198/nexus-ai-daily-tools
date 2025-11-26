export interface NavItem {
  name: string;
  url: string;
  description: string;
  category: 'Chat' | 'Image' | 'Video' | 'Coding' | 'Audio' | 'Productivity';
  icon?: string;
  popular?: boolean;
}

export interface NewsItem {
  title: string;
  summary: string;
  date: string;
  sourceUrl?: string;
  sourceTitle?: string;
}

export interface GeminiNewsResponse {
  news: NewsItem[];
}
