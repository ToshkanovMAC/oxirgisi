import axiosInstance from '../config/axios.config';

export const fetchProductsApi = async ({ params }) => {
  const response = await axiosInstance.get('/products', { params });
  return response.data;
};

export const fetchFilterMetaApi = async () => {
  const response = await axiosInstance.get('/products', { params: { limit: 1000 } });
  const allProducts = response.data.products || response.data;
  
  return {
    types: [...new Set(allProducts.map((p) => p.type).filter(Boolean))],
    sizes: [...new Set(allProducts.map((p) => p.size).filter(Boolean))],
    styles: [...new Set(allProducts.map((p) => p.dressStyle).filter(Boolean))],
    colors: [...new Set(allProducts.flatMap((p) => p.colors || []).filter(Boolean))],
  };
};

export const PRODUCTS_CHANGED_EVENT = 'products_changed';
