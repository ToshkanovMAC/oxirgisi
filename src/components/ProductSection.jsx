import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../config/axios.config';
import ProductCard from './ProductCard';

export default function ProductSection({ title, offset = 0, limit = 4 }) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axiosInstance.get(`/products`, {
          params: {
            limit: limit,
            page: Math.floor(offset / limit) + 1
          }
        });
        setProducts(response.data.products || []);
      } catch (error) {
      }
    };

    fetchProducts();
  }, [offset, limit]);

  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-[100px] py-10 lg:py-16 border-b border-gray-100 last:border-0">
      <h2 className="text-3xl lg:text-[48px] font-black text-center mb-8 lg:mb-12 uppercase tracking-tighter font-['Integral_CF']">
        {title}
      </h2>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      <div className="flex justify-center mt-8 lg:mt-12">
        <button 
          onClick={() => navigate('/category/casual')}
          className="w-full lg:w-auto px-12 py-4 border border-gray-200 rounded-full font-medium hover:bg-black hover:text-white transition-all duration-300">
          View All
        </button>
      </div>
    </section>
  );
}
