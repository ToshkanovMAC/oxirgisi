import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import emailIcon from '../assets/email.svg';
import twitterIcon from '../assets/twitter.svg';
import facebookIcon from '../assets/facebook.svg';
import instagramIcon from '../assets/instagram.svg';
import githubIcon from '../assets/github.svg';
import visaIcon from '../assets/visa.svg';
import mastercardIcon from '../assets/mastercard.svg';
import paypalIcon from '../assets/paypal.svg';
import applepayIcon from '../assets/apple.svg';
import googlepayIcon from '../assets/googlepay.svg';

export default function Footer() {
  const [successMsg, setSuccessMsg] = useState('');

  const formik = useFormik({
    initialValues: { email: '' },
    validationSchema: Yup.object({
      email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
    }),
    onSubmit: (values, { resetForm }) => {
      setSuccessMsg('Subscribed successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
      resetForm();
    },
  });

  return (
    <footer className="mt-32 relative bg-[#F0F0F0] pt-40 lg:pt-32 pb-12">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1440px] px-4 lg:px-[100px]">
        <div className="bg-black rounded-[20px] px-6 lg:px-16 py-8 lg:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-24">
          <h2 className="text-white text-[32px] leading-8 lg:text-[40px] font-black lg:leading-tight max-w-[551px] font-['Integral_CF'] text-left">
            STAY UPTO DATE ABOUT<br className="lg:hidden" /> OUR LATEST OFFERS
          </h2>
          <form onSubmit={formik.handleSubmit} className="w-full lg:max-w-[349px] flex flex-col gap-3 lg:gap-4">
            <div className={`bg-white rounded-full flex items-center px-4 py-3 lg:py-3 gap-3 ${formik.touched.email && formik.errors.email ? 'border border-red-500' : ''}`}>
              <img src={emailIcon} alt="Email" className="w-5 h-5 lg:w-6 lg:h-6 object-contain" />
              <input 
                type="email" 
                name="email"
                placeholder="Enter your email address" 
                className="bg-transparent border-none outline-none w-full text-black text-sm lg:text-base"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.email && formik.errors.email ? (
              <div className="text-red-300 text-sm px-4">{formik.errors.email}</div>
            ) : null}
            {successMsg && (
              <div className="text-green-300 text-sm px-4">{successMsg}</div>
            )}
            <button type="submit" className="bg-white text-black font-medium rounded-full py-3 lg:py-3 hover:bg-gray-200 transition-colors w-full text-sm lg:text-base cursor-pointer">
              Subscribe to Newsletter
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 lg:px-[100px]">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-8 gap-x-4 lg:gap-8 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-[28px] lg:text-3xl font-black mb-4 lg:mb-6 uppercase tracking-tighter">SHOP.CO</h3>
            <p className="text-black/60 text-sm leading-relaxed mb-6 lg:mb-8">
              We have clothes that suits your style and which you're proud to wear. From women to men.
            </p>
            <div className="flex gap-3">
               <img src={twitterIcon} alt="Twitter" className="w-7 h-7 cursor-pointer hover:opacity-70" />
               <img src={facebookIcon} alt="Facebook" className="w-7 h-7 cursor-pointer hover:opacity-70" />
               <img src={instagramIcon} alt="Instagram" className="w-7 h-7 cursor-pointer hover:opacity-70" />
               <img src={githubIcon} alt="Github" className="w-7 h-7 cursor-pointer hover:opacity-70" />
            </div>
          </div>

          <div>
            <h4 className="font-medium lg:font-bold mb-4 lg:mb-6 tracking-widest text-sm lg:text-base">COMPANY</h4>
            <ul className="flex flex-col gap-3 lg:gap-4 text-black/60 text-sm lg:text-base">
              <li className="hover:text-black cursor-pointer transition-colors">About</li>
              <li className="hover:text-black cursor-pointer transition-colors">Features</li>
              <li className="hover:text-black cursor-pointer transition-colors">Works</li>
              <li className="hover:text-black cursor-pointer transition-colors">Career</li>
            </ul>
          </div>

          <div>
             <h4 className="font-medium lg:font-bold mb-4 lg:mb-6 tracking-widest text-sm lg:text-base">HELP</h4>
             <ul className="flex flex-col gap-3 lg:gap-4 text-black/60 text-sm lg:text-base">
               <li className="hover:text-black cursor-pointer transition-colors">Customer Support</li>
               <li className="hover:text-black cursor-pointer transition-colors">Delivery Details</li>
               <li className="hover:text-black cursor-pointer transition-colors">Terms & Conditions</li>
               <li className="hover:text-black cursor-pointer transition-colors">Privacy Policy</li>
             </ul>
          </div>

          <div>
             <h4 className="font-medium lg:font-bold mb-4 lg:mb-6 tracking-widest text-sm lg:text-base">FAQ</h4>
             <ul className="flex flex-col gap-3 lg:gap-4 text-black/60 text-sm lg:text-base">
               <li className="hover:text-black cursor-pointer transition-colors">Account</li>
               <li className="hover:text-black cursor-pointer transition-colors">Manage Deliveries</li>
               <li className="hover:text-black cursor-pointer transition-colors">Orders</li>
               <li className="hover:text-black cursor-pointer transition-colors">Payments</li>
             </ul>
          </div>
          
          <div>
             <h4 className="font-medium lg:font-bold mb-4 lg:mb-6 tracking-widest text-sm lg:text-base">RESOURCES</h4>
             <ul className="flex flex-col gap-3 lg:gap-4 text-black/60 text-sm lg:text-base">
               <li className="hover:text-black cursor-pointer transition-colors">Free eBooks</li>
               <li className="hover:text-black cursor-pointer transition-colors">Development Tutorial</li>
               <li className="hover:text-black cursor-pointer transition-colors">How to - Blog</li>
               <li className="hover:text-black cursor-pointer transition-colors">Youtube Playlist</li>
             </ul>
          </div>
        </div>

        <div className="border-t border-black/10 pt-6 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-black/60 text-sm">Shop.co © 2000-2023. All Rights Reserved</p>
          <div className="flex gap-2 lg:gap-3 flex-wrap justify-center">
             <img src={visaIcon} alt="Visa" className="h-6 lg:h-7 w-auto object-contain cursor-pointer" />
             <img src={mastercardIcon} alt="Mastercard" className="h-6 lg:h-7 w-auto object-contain cursor-pointer" />
             <img src={paypalIcon} alt="Paypal" className="h-6 lg:h-7 w-auto object-contain cursor-pointer" />
             <img src={applepayIcon} alt="Apple Pay" className="h-6 lg:h-7 w-auto object-contain cursor-pointer" />
             <img src={googlepayIcon} alt="Google Pay" className="h-6 lg:h-7 w-auto object-contain cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
