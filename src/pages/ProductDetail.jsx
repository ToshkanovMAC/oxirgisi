import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../config/axios.config';
import ProductSection from '../components/ProductSection';
import StarIcon from '../assets/star.svg';
import checkIcon from '../assets/check.svg';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [mainImage, setMainImage] = useState('');
  const [activeTab, setActiveTab] = useState('Rating & Reviews');
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('Large');
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchData = async () => {
      try {
        const res = await axiosInstance.get(`/products/${id}`);
        const prodData = res.data.product || res.data || {};
        setProduct(prodData);
        
        const pics = prodData?.pictures || prodData?.product?.pictures;
        setMainImage(pics?.length > 0 ? pics[0] : '');

        const reviewsRes = await axiosInstance.get('/reviews');
        setReviews(reviewsRes.data.reviews || []);
      } catch (err) {
      }
    };
    fetchData();
  }, [id]);

  const colors = ['#4F4631', '#314F4A', '#31344F'];
  const sizes = ['Small', 'Medium', 'Large', 'X-Large'];
  const description = product?.description || "This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.";

  const originalPrice = product?.price || 0;
  const hasDiscount = product?.discount && product?.discount > 0;
  const currentPrice = hasDiscount 
    ? Math.round(originalPrice * (1 - product?.discount / 100)) 
    : originalPrice;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 5);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <img 
          key={i} 
          src={StarIcon} 
          alt="star" 
          className={`w-5 h-5 ${i <= fullStars ? "" : "opacity-20"}`}/>
      );
    }
    return stars;
  };

  const productImages = product?.pictures?.length > 0 
    ? [product.pictures[0], product.pictures[0], product.pictures[0]] 
    : ['', '', ''];

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-[100px] py-6 font-sans">
      <div className="flex items-center gap-2 text-sm text-black/60 mb-8">
        <Link to="/" className="hover:text-black cursor-pointer">Home</Link>
        <span>&gt;</span>
        <span className="hover:text-black cursor-pointer">Shop</span>
        <span>&gt;</span>
        <span className="hover:text-black cursor-pointer">Men</span>
        <span>&gt;</span>
        <span className="text-black font-medium">T-shirts</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 mb-20">
        <div className="flex flex-col-reverse lg:flex-row gap-4 lg:w-1/2">
          <div className="flex lg:flex-col justify-between lg:justify-start gap-4 lg:w-[152px]">
            {productImages.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setMainImage(img)}
                className={`w-[calc(33.33%-10px)] lg:w-full aspect-square rounded-[20px] overflow-hidden border-2 flex items-center justify-center bg-[#F0EEED] ${mainImage === img ? 'border-black' : 'border-transparent'}`}>
                {img && <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />}
              </button>
            ))}
          </div>
          <div className="flex-1 aspect-square lg:aspect-auto lg:h-[530px] rounded-[20px] overflow-hidden bg-[#F0EEED] flex items-center justify-center">
            {mainImage && <img src={mainImage} alt={product?.name || 'Product'} className="w-full h-full object-cover" />}
          </div>
        </div>

        <div className="lg:w-1/2 flex flex-col pt-0 lg:pt-2">
          <h1 className="text-3xl lg:text-[40px] font-black uppercase tracking-tighter mb-3 leading-tight font-['Integral_CF']">
            {product?.name || 'ONE LIFE GRAPHIC T-SHIRT'}
          </h1>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="flex gap-1">
              {renderStars(product?.rank)}
            </div>
            <span className="text-black/60 text-sm lg:text-base">
              {product?.rank || '4.5'}/<span className="text-black/60">5</span>
            </span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <span className="font-bold text-2xl lg:text-[32px]">${currentPrice}</span>
            {hasDiscount && (
              <>
                <span className="text-black/40 line-through font-bold text-2xl lg:text-[32px]">
                  ${originalPrice}
                </span>
                <span className="bg-[#FF3333]/10 text-[#FF3333] px-3 py-1.5 rounded-full font-medium text-sm lg:text-base ml-1">
                  -{product?.discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-black/60 leading-relaxed mb-6 text-sm lg:text-base">
            {description}
          </p>

          <hr className="border-black/10 mb-6" />

          <div className="mb-6">
            <p className="text-black/60 mb-4 text-sm lg:text-base">Select Colors</p>
            <div className="flex gap-4">
              {colors.map((color, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedColor(idx)}
                  className="w-10 h-10 rounded-full flex items-center justify-center relative border border-black/10 transition-transform hover:scale-110"
                  style={{ backgroundColor: color }}>
                  {selectedColor === idx && (
                    <img src={checkIcon} alt="Selected" className="w-4 h-4 invert" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-black/10 mb-6" />

          <div className="mb-6">
            <p className="text-black/60 mb-4 text-sm lg:text-base">Choose Size</p>
            <div className="flex flex-wrap gap-3">
              {sizes.map((size) => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-3 rounded-full text-sm lg:text-base transition-colors ${selectedSize === size ? 'bg-black text-white' : 'bg-[#F0F0F0] text-black/60 hover:bg-gray-200'}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-black/10 mb-6" />

          <div className="flex gap-5 mt-auto">
            <div className="bg-[#F0F0F0] rounded-full flex items-center justify-between w-[170px] px-5 py-4">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-2xl font-medium cursor-pointer hover:opacity-70 transition-opacity">−</button>
              <span className="font-medium">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="text-2xl font-medium cursor-pointer hover:opacity-70 transition-opacity">+</button>
            </div>
            <button className="flex-1 bg-black text-white rounded-full font-medium py-4 hover:bg-gray-800 transition-colors">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-between border-b border-black/10 mb-8 overflow-x-auto no-scrollbar">
        {['Product Details', 'Rating & Reviews', 'FAQs'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-5 px-4 text-lg lg:text-xl font-medium whitespace-nowrap transition-colors border-b-2 relative top-[2px] ${activeTab === tab ? 'text-black border-black border-b-[3px]' : 'text-black/60 border-transparent hover:text-black'}`}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Rating & Reviews' && (
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-xl lg:text-2xl flex items-center gap-2">
              All Reviews <span className="text-black/60 text-sm lg:text-base font-normal">(451)</span>
            </h3>
            <div className="flex gap-2">
              <button className="w-12 h-12 bg-[#F0F0F0] rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21.0004 20.9999L16.6504 16.6499" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="hidden lg:flex items-center gap-2 bg-[#F0F0F0] rounded-full px-5 py-3 font-medium hover:bg-gray-200 transition-colors">
                Latest
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 6L8 10L12 6" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="bg-black text-white rounded-full px-5 py-3 font-medium hover:bg-gray-800 transition-colors">
                Write a Review
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2, 3, 4, 5, 6].map((idx) => {
              const review = reviews[idx % reviews.length] || {
                reviewerName: "Samantha D.",
                stars: 5,
                comment: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt.",
                _id: idx
              };
              
              return (
                <div key={idx} className="border border-black/10 rounded-[20px] p-6 lg:p-8">
                   <div className="flex justify-between items-start mb-4">
                     <div className="flex gap-1">
                       {renderStars(review?.stars)}
                     </div>
                     <button className="text-black/40 hover:text-black">
                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                         <path d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                         <path d="M19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11C18.4477 11 18 11.4477 18 12C18 12.5523 18.4477 13 19 13Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                         <path d="M5 13C5.55228 13 6 12.5523 6 12C6 11.4477 5.55228 11 5 11C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                       </svg>
                     </button>
                   </div>
                   <div className="flex items-center gap-2 mb-3">
                     <h4 className="font-bold text-lg lg:text-xl">{review?.reviewerName}</h4>
                     <img src={checkIcon} alt="Verified" className="w-5 h-5 bg-green-500 rounded-full" />
                   </div>
                   <p className="text-black/60 leading-relaxed text-sm lg:text-base mb-6">
                     "{review?.comment}"
                   </p>
                   <p className="text-black/60 font-medium text-sm lg:text-base">
                     Posted on August 14, 2023
                   </p>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center mt-10">
            <button className="px-10 py-4 border border-black/10 rounded-full font-medium hover:bg-gray-50 transition-colors">
              Load More Reviews
            </button>
          </div>
        </div>
      )}

      <ProductSection title="YOU MIGHT ALSO LIKE" offset={4} />
    </div>
  );
}
