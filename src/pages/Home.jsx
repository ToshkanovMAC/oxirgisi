import Hero from '../components/Hero';
import ProductSection from '../components/ProductSection';
import DressStyle from '../components/DressStyle';
import HappyCustomers from '../components/HappyCustomers';

export default function Home() {
  return (
    <div className="pb-20">
      <Hero />
      <ProductSection title="NEW ARRIVALS" offset={0} />
      <ProductSection title="TOP SELLING" offset={4} />
      <DressStyle />
      <HappyCustomers />
    </div>
  );
}
