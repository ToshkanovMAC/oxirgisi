export default function TopBanner({ onDismiss }) {
  return (
    <div className="bg-black text-white py-2 px-4 relative text-center text-xs sm:text-sm md:text-base font-sans flex items-center justify-center">
      <p className="flex-1">
        Sign up and get 20% off to your first order.{" "}
        <a href="#" className="underline font-medium">Sign Up Now</a>
      </p>
      <button 
        onClick={onDismiss}
        className="hidden sm:block absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity font-bold text-lg">
        ✕
      </button>
    </div>
  );
}
