import axiosInstance from '../../config/axios.config';

export const adminLoginApi = async (credentials) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (credentials.username === 'admin' && credentials.password === 'admin123') {
        resolve({ token: 'mock-jwt-token-abcd1234' });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 1000);
  });
};

export const fetchDashboardStats = async () => {
  try {
    const [productsRes, ordersRes, reviewsRes] = await Promise.allSettled([
      axiosInstance.get('/products', { params: { limit: 50 } }),
      axiosInstance.get('/orders', { params: { limit: 50 } }),
      axiosInstance.get('/reviews', { params: { limit: 50 } })
    ]);

    const productList = productsRes.status === 'fulfilled' ? (productsRes.value.data.products || productsRes.value.data || []) : [];
    const orderList = ordersRes.status === 'fulfilled' ? (ordersRes.value.data.orders || ordersRes.value.data || []) : [];
    const reviewList = reviewsRes.status === 'fulfilled' ? (reviewsRes.value.data.reviews || reviewsRes.value.data || []) : [];

    const productsCount = productsRes.status === 'fulfilled' ? (productsRes.value.data.count || productList.length || 0) : 0;
    const ordersCount = ordersRes.status === 'fulfilled' ? (ordersRes.value.data.count || orderList.length || 0) : 0;
    const reviewsCount = reviewsRes.status === 'fulfilled' ? (reviewsRes.value.data.count || reviewList.length || 0) : 0;

    return {
      productsCount,
      ordersCount,
      reviewsCount,
      recentProducts: productList.slice(0, 5),
      recentOrders: orderList.slice(0, 5)
    };
  } catch (error) {
    return { productsCount: 0, ordersCount: 0, reviewsCount: 0, recentProducts: [], recentOrders: [] };
  }
};

export const fetchAdminProducts = async () => {
  const response = await axiosInstance.get('/products');
  return response.data.products || response.data || [];
};

export const createProduct = async (data) => {
  const response = await axiosInstance.post('/products', data);
  return response.data;
};

export const updateProduct = async ({ id, data }) => {
  const response = await axiosInstance.put(`/products/${id}`, data);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await axiosInstance.delete(`/products/${id}`);
  return response.data;
};

export const fetchAdminComments = async () => {
  const response = await axiosInstance.get('/reviews');
  return response.data.reviews || response.data || [];
};
