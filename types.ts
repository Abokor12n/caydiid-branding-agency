
// FIX: Import ElementType from 'react' to resolve 'Cannot find namespace React' error.
import type { ElementType } from 'react';

export interface Service {
  icon: ElementType;
  title: string;
  description: string;
  slug: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}
