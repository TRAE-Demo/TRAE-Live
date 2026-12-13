import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PlatformSection from './components/PlatformSection';
import ValueSection from './components/ValueSection';
import SecuritySection from './components/SecuritySection';
import Footer from './components/Footer';

export default function App() {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <div className={`app${bannerVisible ? '' : ' banner-hidden'}`}>
      <Header bannerVisible={bannerVisible} onCloseBanner={() => setBannerVisible(false)} />
      <main className="main">
        <Hero />
        <PlatformSection />
        <ValueSection />
        <SecuritySection />
      </main>
      <Footer />
    </div>
  );
}
