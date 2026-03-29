import StarIcon from '../assets/star.svg';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 5);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <img 
          key={i} 
          src={StarIcon} 
          alt="star" 
          className={`w-[18.49px] h-[18.49px] ${i <= fullStars ? "" : "opacity-20"}`}/>
      );
    }
    return stars;
  };

  const imageUrl = product.pictures?.length > 0 
    ? product.pictures[0] 
    : '';

  const originalPrice = product.price || 0;
  const hasDiscount = product.discount && product.discount > 0;
  const currentPrice = hasDiscount 
    ? Math.round(originalPrice * (1 - product.discount / 100)) 
    : originalPrice;

  return (
    <Link to={`/product/${product._id}`} className="flex flex-col gap-1 group">
      <div className="bg-[#F0EEED] rounded-[20px] aspect-square overflow-hidden flex items-center justify-center p-4 mb-2">
        <img 
          src={imageUrl} 
          alt={product?.name || 'Product'} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"/>
      </div>
      <h3 className="font-bold text-base md:text-[20px] leading-tight truncate capitalize text-[#000000]">{product?.name?.toLowerCase() || ''}</h3>
      <div className="flex items-center gap-3">
        <div className="flex gap-1">
          {renderStars(product.rank)}
        </div>
        <span className="text-sm font-normal">
          {product.rank || 5.0}/<span className="text-[#000000]/60">5</span>
        </span>
      </div>
      <div className="flex items-center gap-2.5 mt-1">
        <span className="font-bold text-xl md:text-[24px] text-black">${currentPrice}</span>
        {hasDiscount && (
          <div className="flex items-center gap-2.5">
            <span className="text-[#000000]/40 line-through font-bold text-xl md:text-[24px]">
              ${originalPrice}
            </span>
            <span className="bg-[#FF3333]/10 text-[#FF3333] text-[10px] md:text-xs px-3 py-1 rounded-full font-medium">
              -{product.discount}%
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
