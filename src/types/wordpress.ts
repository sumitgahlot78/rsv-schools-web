export interface WPRenderedField {
  rendered: string;
  protected?: boolean;
}

export interface WPPage {
  id: number;
  date: string;
  modified: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: WPRenderedField;
  content: WPRenderedField;
  excerpt: WPRenderedField;
  author: number;
  featured_media: number;
  parent: number;
  menu_order: number;
  template: string;
}

export interface WPMediaSize {
  file: string;
  width: number;
  height: number;
  filesize?: number;
  mime_type: string;
  source_url: string;
}

export interface WPMedia {
  id: number;
  date: string;
  slug: string;
  title: WPRenderedField;
  alt_text: string;
  caption: WPRenderedField;
  media_type: 'image' | 'file' | string;
  mime_type: string;
  source_url: string;
  post: number | null;
  media_details?: {
    width?: number;
    height?: number;
    file?: string;
    filesize?: number;
    sizes?: Record<string, WPMediaSize>;
  };
}

export interface WPCategory {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  parent: number;
}

export interface WPTag {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
}

export interface WPPost {
  id: number;
  date: string;
  modified: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: WPRenderedField;
  content: WPRenderedField;
  excerpt: WPRenderedField;
  author: number;
  featured_media: number;
  sticky: boolean;
  categories: number[];
  tags: number[];
  _embedded?: {
    'wp:featuredmedia'?: WPMedia[];
    'wp:term'?: Array<Array<WPCategory | WPTag>>;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  totalPages: number;
}
