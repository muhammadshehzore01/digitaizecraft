export interface Service {
  id: number;
  name: string;
  slug: string;
  starting_price: string;
  icon: string;
  short_description: string;
  features: string[];
  popular_types: string[];
  meta_title: string;
  meta_description: string;
  focus_keywords: string;
  is_active: boolean;
  created_at: string;
}

export interface Location {
  id: number;
  city: string;
  state: string;
  slug: string;
  is_active: boolean;
  created_at: string;
}

export interface PageContent {
  id?: number | null;
  page_type: string;
  slug: string;
  h1: string;
  hero_subtitle: string;
  sections: any[];
  related_links: { anchor: string; url: string }[];
  meta_title: string;
  meta_description: string;
  focus_keywords: string;
  schema_json?: any;
  service?: number;
  location?: number;
  is_active: boolean;
  updated_at?: string;
}

export interface Order {
  id: number;
  order_number: string;
  customer_name: string;
  customer_email: string;
  phone: string;
  service: number;
  placement: string;
  estimated_stitch_count: number;
  turnaround_hours: number;
  format_requested: string;
  design_file_url: string;
  notes: string;
  status: string;
  price_quoted: string;
  created_at: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  author: string;
  published_at: string;
  is_published: boolean;
  meta_title: string;
  meta_description: string;
  focus_keywords: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  service?: number;
  before_image: string;
  after_image: string;
  stitch_count: number;
  format_types: string;
  description: string;
  is_featured: boolean;
  created_at: string;
}
