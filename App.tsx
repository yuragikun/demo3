
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceDetails from './components/ServiceDetails';
import WhyChooseUs from './components/WhyChooseUs';
import ServiceFlow from './components/ServiceFlow';
import ScopeSection from './components/ScopeSection';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Scene3D from './components/Scene3D';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <Scene3D />
      <Header />
      <main className="relative z-10">
        <Hero />
        <ServiceDetails />
        <WhyChooseUs />
        <ServiceFlow />
        <ScopeSection />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
