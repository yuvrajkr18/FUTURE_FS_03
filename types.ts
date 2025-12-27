
export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  imageUrl: string;
  tags: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  imageUrl: string;
}

export enum NavigationPaths {
  HOME = '/',
  ABOUT = '/about',
  PRODUCTS = '/products',
  BLOG = '/blog',
  CONTACT = '/contact'
}
