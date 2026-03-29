import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import TopBanner from '../components/TopBanner';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Layout() {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="min-h-screen bg-white font-sans text-black flex flex-col">
      {showBanner && <TopBanner onDismiss={() => setShowBanner(false)} />}
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
