import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSearch } from '../store/store';
import Logo from '../assets/logo.svg';
import CartIcon from '../assets/cart.svg';
import UserIcon from '../assets/user.svg';
import SearchIcon from '../assets/search.svg';
import ChevronIcon from '../assets/arrow.svg';

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const searchValue = useSelector((state) => state.filters.search);

  const handleSearch = (e) => {
    const value = e.target.value;
    dispatch(setSearch(value));
    if (window.location.pathname !== '/category/casual') {
      navigate('/category/casual');
    }
  };

  return (
    <nav className="max-w-[1440px] mx-auto px-4 lg:px-[100px] py-4 lg:py-6 flex items-center justify-between gap-4 lg:gap-8 font-sans">
      <div className="flex items-center gap-4">
        <button className="lg:hidden">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 12H21" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 6H21" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 18H21" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <img 
          src={Logo} 
          alt="SHOP.CO" 
          className="h-5 lg:h-6 cursor-pointer" 
          onClick={() => navigate('/')}/>
      </div>
      
      <ul className="hidden lg:flex items-center gap-6 font-medium">
        <li 
          className="flex items-center gap-1 cursor-pointer hover:opacity-70 text-black font-sans"
          onClick={() => navigate('/category/casual')}
        >
          Shop <img src={ChevronIcon} alt="" className="w-3 h-3" />
        </li>
        <li className="cursor-pointer hover:opacity-70">On Sale</li>
        <li className="cursor-pointer hover:opacity-70">New Arrivals</li>
        <li className="cursor-pointer hover:opacity-70">Brands</li>
      </ul>

      <div className="hidden lg:flex flex-1 items-center bg-[#F0F0F0] rounded-full px-4 py-3 gap-3">
        <img src={SearchIcon} alt="Search" className="w-5 h-5" />
        <input 
          type="text" 
          placeholder="Search for products..." 
          value={searchValue}
          onChange={handleSearch}
          className="bg-transparent border-none outline-none w-full text-sm font-sans"/>
      </div>

      <div className="flex items-center gap-3 lg:gap-4">
        <div className="lg:hidden cursor-pointer">
          <img src={SearchIcon} alt="Search" className="w-6 h-6" />
        </div>
        <img src={CartIcon} alt="Cart" className="w-6 h-6 cursor-pointer hover:opacity-70" />
        <img src={UserIcon} alt="User" className="w-6 h-6 cursor-pointer hover:opacity-70" />
      </div>
    </nav>
  );
}
