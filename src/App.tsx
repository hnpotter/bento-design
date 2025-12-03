import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProcessWorkflow from '@/components/ProcessWorkflow';
import LiveProjectFeed from '@/components/LiveProjectFeed';
import CostEstimator from '@/components/CostEstimator';
import Footer from '@/components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-zinc-900 bg-slate-50 selection:bg-blue-200 selection:text-blue-900">
      <Navbar />
      <main>
        <HeroSection />
        <ProcessWorkflow />
        <LiveProjectFeed />
        <CostEstimator />
      </main>
      <Footer />
    </div>
  );
};

export default App;
