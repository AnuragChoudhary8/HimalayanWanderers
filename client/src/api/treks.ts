import api from './index';

export interface Trek {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  duration: string;
  difficulty: string;
  images: string[];
  featured: boolean;
  elevation: string;
  location: string;
}

export const getTreks = async (params?: any) => {
  const response = await api.get('/treks', { params });
  return response.data;
};

export const getFeaturedTreks = async () => {
  const response = await api.get('/treks/featured');
  return response.data;
};

export const getTrekBySlug = async (slug: string) => {
  const response = await api.get(`/treks/${slug}`);
  return response.data;
};
