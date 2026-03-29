import casualImg from '../assets/casual.png';
import formalImg from '../assets/formal.png';
import partyImg from '../assets/party.png';
import gymImg from '../assets/gym.png';

export default function DressStyle() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-[100px] py-10 lg:py-16">
      <div className="bg-[#F0F0F0] rounded-[20px] lg:rounded-[40px] py-10 lg:py-16 px-6 lg:px-16">
        <h2 className="text-3xl lg:text-[48px] font-black text-center mb-8 lg:mb-12 uppercase tracking-tighter font-['Integral_CF']">
          BROWSE BY DRESS STYLE
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
          <div className="bg-white rounded-[20px] aspect-[4/3] lg:col-span-1 relative overflow-hidden group cursor-pointer">
            <h3 className="text-2xl lg:text-[36px] font-bold p-6 lg:p-9 absolute z-10 top-0 left-0">Casual</h3>
            <img src={casualImg} alt="Casual" className="absolute w-full h-full object-cover object-right top-0 right-0 group-hover:scale-105 transition-transform duration-500" />
          </div>
          
          <div className="bg-white rounded-[20px] aspect-[4/3] lg:aspect-auto lg:col-span-2 relative overflow-hidden group cursor-pointer">
            <h3 className="text-2xl lg:text-[36px] font-bold p-6 lg:p-9 absolute z-10 top-0 left-0">Formal</h3>
            <img src={formalImg} alt="Formal" className="absolute w-full h-full object-cover object-right top-0 right-0 group-hover:scale-105 transition-transform duration-500" />
          </div>

          <div className="bg-white rounded-[20px] aspect-[4/3] lg:aspect-auto lg:col-span-2 relative overflow-hidden group cursor-pointer">
            <h3 className="text-2xl lg:text-[36px] font-bold p-6 lg:p-9 absolute z-10 top-0 left-0">Party</h3>
            <img src={partyImg} alt="Party" className="absolute w-full h-full object-cover object-right top-0 right-0 group-hover:scale-105 transition-transform duration-500" />
          </div>

          <div className="bg-white rounded-[20px] aspect-[4/3] lg:col-span-1 relative overflow-hidden group cursor-pointer">
            <h3 className="text-2xl lg:text-[36px] font-bold p-6 lg:p-9 absolute z-10 top-0 left-0">Gym</h3>
            <img src={gymImg} alt="Gym" className="absolute w-full h-full object-cover object-right top-0 right-0 group-hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
