import HeroImage from '../assets/hero-image.png';

export default function Hero() {
  return (
    <div className="bg-[#F2F0F1]">
      <section className="overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-[100px] pt-10 lg:pt-16 flex flex-col lg:flex-row items-center relative">
          <div className="flex-1 z-10 text-left">
            <h2 className="text-[36px] leading-[34px] lg:text-[64px] font-black lg:leading-[64px] mb-5 lg:mb-8 tracking-tight max-w-[577px]">
              FIND CLOTHES THAT<br className="lg:hidden" /> MATCHES YOUR STYLE
            </h2>
            <p className="text-gray-500 text-sm lg:text-base mb-6 lg:mb-8 max-w-lg">
              Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
            </p>
            <button className="bg-black text-white w-full lg:w-auto px-12 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors mb-10 lg:mb-12">
              Shop Now
            </button>

            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-6 gap-y-4 lg:gap-8 mb-0 lg:mb-12">
              <div className="text-left">
                <h3 className="text-2xl lg:text-[40px] font-bold text-black">200+</h3>
                <p className="text-gray-500 text-xs lg:text-base">International Brands</p>
              </div>
              <div className="w-[1px] h-[52px] bg-gray-300"></div>
              <div className="text-left">
                <h3 className="text-2xl lg:text-[40px] font-bold text-black">2,000+</h3>
                <p className="text-gray-500 text-xs lg:text-base">High-Quality Products</p>
              </div>
              <div className="w-[1px] h-[52px] bg-gray-300 hidden lg:block"></div>
              <div className="text-center lg:text-left w-full lg:w-auto mt-2 lg:mt-0">
                <h3 className="text-2xl lg:text-[40px] font-bold text-black">30,000+</h3>
                <p className="text-gray-500 text-xs lg:text-base">Happy Customers</p>
              </div>
            </div>
          </div>

          <div className="flex-1 relative w-full flex justify-center lg:justify-end mt-4 lg:mt-0">
            <img 
              src={HeroImage} 
              alt="Hero" 
              className="w-full max-w-[500px] lg:max-w-none h-auto object-cover"/>
          </div>
        </div>
      </section>

      <section className="bg-black py-8 lg:py-12">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-[100px] flex flex-wrap justify-center lg:justify-between items-center gap-6 lg:gap-16">
          <span className="text-white text-2xl lg:text-3xl font-serif font-bold italic tracking-wider">VERSACE</span>
          <span className="text-white text-3xl lg:text-4xl font-black">ZARA</span>
          <span className="text-white text-2xl lg:text-3xl font-serif font-bold">GUCCI</span>
          <span className="text-white text-3xl lg:text-4xl font-bold tracking-tighter">PRADA</span>
          <span className="text-white text-2xl lg:text-3xl font-serif font-medium">Calvin Klein</span>
        </div>
      </section>
    </div>
  );
}
