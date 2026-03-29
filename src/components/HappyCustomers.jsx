import { useEffect, useState } from 'react';
import axiosInstance from '../config/axios.config';
import checkIcon from '../assets/check.svg';
import starIcon from '../assets/star.svg';
import leftArrow from '../assets/left-arrow.svg';
import rightArrow from '../assets/right-arrow.svg';

export default function HappyCustomers() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axiosInstance.get('/reviews');
        setReviews(response.data.reviews || []);
      } catch (error) {
      }
    };
    fetchReviews();
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 5);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <img key={i} src={starIcon} alt="star" className={`w-5 h-5 ${i <= fullStars ? '' : 'opacity-20'}`} />
      );
    }
    return stars;
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-[100px] py-10 lg:py-16">
      <div className="flex items-end lg:items-center justify-between mb-8 lg:mb-10">
        <h2 className="text-3xl lg:text-[48px] font-black uppercase tracking-tighter font-['Integral_CF'] text-left">
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="flex gap-4">
          <button className="hover:opacity-70 transition-opacity">
            <img src={leftArrow} alt="Previous" className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
          <button className="hover:opacity-70 transition-opacity">
            <img src={rightArrow} alt="Next" className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
        </div>
      </div>

      <div className="flex overflow-x-auto gap-5 snap-x pb-8">
        {reviews.map((review) => (
          <div key={review._id} className="min-w-[300px] md:min-w-[400px] max-w-[400px] flex-shrink-0 border border-black/10 rounded-[20px] p-8 snap-start">
            <div className="flex gap-1 mb-4">
              {renderStars(review.stars)}
            </div>
            <div className="flex items-center gap-2 mb-3">
              <h3 className="text-xl font-bold">{review.reviewerName}</h3>
              <img src={checkIcon} alt="Verified" className="w-5 h-5 bg-green-500 rounded-full" />
            </div>
            <p className="text-black/60 leading-relaxed text-sm md:text-base">
              "{review.comment}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
