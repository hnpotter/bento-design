import React, { useState } from 'react';
import { Menu, X, Phone, ArrowRight, Check, ShieldCheck, Hammer, Clock, Home, Building2, Ruler, PaintBucket } from 'lucide-react';
import CostEstimator from './components/CostEstimator';
import ChatWidget from './components/ChatWidget';
import ProcessTimeline from './components/ProcessTimeline';
import ProjectShowcase from './components/ProjectShowcase';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-600">
      {/* Floating Navbar */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <nav className="neu-flat rounded-full px-6 py-3 flex justify-between items-center w-full max-w-6xl bg-[#E0E5EC]/90 backdrop-blur-sm">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="neu-icon-btn w-10 h-10 rounded-xl text-blue-600">
              <Building2 size={20} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-extrabold text-slate-700 tracking-tight">Brick<span className="text-blue-500">&</span>Bolt</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {['How It Works', 'Why Us', 'Pricing'].map((item, idx) => (
               <button 
                key={idx}
                onClick={() => scrollToSection(item.toLowerCase().replace(/\s/g, '-').replace('pricing', 'estimator'))} 
                className="px-4 py-2 rounded-full hover:bg-slate-200/50 transition-colors text-slate-600 font-bold text-sm"
               >
                 {item}
               </button>
            ))}
            <button className="neu-flat-sm active:shadow-inner bg-[#E0E5EC] text-blue-600 px-6 py-2.5 rounded-full font-bold transition-all transform active:scale-95 flex items-center border border-white/20">
              <Phone size={18} className="mr-2" />
              Let's Talk
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="neu-icon-btn w-10 h-10 rounded-full text-slate-700">
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#E0E5EC] pt-28 px-6 space-y-6">
           {['How It Works', 'Why Us', 'Pricing'].map((item) => (
             <button key={item} onClick={() => scrollToSection('features')} className="neu-flat w-full p-4 rounded-xl text-lg font-bold text-slate-600">
               {item}
             </button>
           ))}
        </div>
      )}

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4 min-h-screen flex items-center relative overflow-hidden">
        {/* Background Image with Overlay - BLURRED REAL ESTATE BACKGROUND */}
        <div className="absolute inset-0 z-[-20]">
            <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2000" 
                alt="Luxury Construction Background" 
                className="w-full h-full object-cover opacity-10 blur-[2px]"
            />
            {/* Gradient Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#E0E5EC]/90 via-[#E0E5EC]/80 to-[#E0E5EC]/50"></div>
        </div>
        {/* Background Decorative Blobs */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl -z-10 animate-float"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-400/10 rounded-full blur-3xl -z-10"></div>

        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left Content */}
            <div className="lg:w-1/2 space-y-10 relative z-10">
              <div className="neu-pressed inline-flex items-center space-x-3 px-5 py-2.5 rounded-full bg-opacity-50 backdrop-blur-sm">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                <span className="text-sm font-bold text-slate-600 uppercase tracking-wide">Premier Construction Experts</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-800 leading-tight drop-shadow-sm">
                We Build <br/>
                <span className="text-gradient">Zero-Compromise</span> Homes
              </h1>
              
              <p className="text-xl text-slate-600 leading-relaxed max-w-lg font-medium">
                18+ Years Expertise. 150+ Homes Delivered. From plot acquisition to final handover, we handle every aspect with complete transparency.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <button 
                  onClick={() => scrollToSection('estimator')}
                  className="neu-flat px-8 py-4 rounded-2xl font-bold text-lg text-blue-600 hover:text-blue-700 transition-all active:scale-95 border border-white/40 flex items-center justify-center group"
                >
                  Start Estimation
                  <div className="ml-3 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight size={16} />
                  </div>
                </button>
                <button className="neu-pressed px-8 py-4 rounded-2xl font-bold text-lg text-slate-500 hover:text-slate-600 transition-all active:scale-95 flex items-center justify-center bg-white/20 backdrop-blur-sm">
                   View Projects
                </button>
              </div>
              
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-[#E0E5EC] overflow-hidden neu-flat">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="neu-glass px-4 py-2 rounded-xl">
                  <p className="font-bold text-slate-800">150+ Homes Delivered</p>
                  <div className="flex text-yellow-500 text-sm">
                    {'★'.repeat(5)}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Content - Visual with Non-Regular Shape */}
            <div className="lg:w-1/2 w-full relative">
              {/* Organic Blob Shape Container */}
              <div className="neu-flat p-6 relative z-10 animate-float bg-opacity-80 backdrop-blur-md" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}>
                <div className="neu-pressed p-3 overflow-hidden" style={{ borderRadius: '38% 62% 68% 32% / 38% 48% 58% 52%' }}>
                  <img 
                    src="https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&q=80&w=800" 
                    alt="Modern Luxury Home" 
                    className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                    style={{ borderRadius: '35% 65% 65% 35% / 35% 45% 55% 45%' }}
                  />
                </div>
                
                {/* Floating Badge 1 */}
                <div className="absolute -left-0 top-20 neu-glass p-4 rounded-2xl flex items-center gap-3 animate-bounce backdrop-blur-md border border-white/50" style={{ animationDuration: '3s' }}>
                   <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 neu-pressed">
                     <ShieldCheck size={20} />
                   </div>
                   <div>
                     <p className="text-xs text-slate-600 font-bold">15-Year Warranty</p>
                     <p className="text-sm font-bold text-slate-800">Structural Guarantee</p>
                   </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute right-0 bottom-10 neu-glass p-4 rounded-2xl flex items-center gap-3 animate-bounce backdrop-blur-md border border-white/50" style={{ animationDuration: '4s' }}>
                   <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 neu-pressed">
                     <Clock size={20} />
                   </div>
                   <div>
                     <p className="text-xs text-slate-600 font-bold">On Time</p>
                     <p className="text-sm font-bold text-slate-800">Fixed Timeline</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid - DARK TEXTURE BACKGROUND for Contrast */}
      <section id="features" className="py-24 relative overflow-hidden">
        {/* Dark Background Image */}
        <div className="absolute inset-0 z-0">
             <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
                alt="Architecture Dark Background" 
                className="w-full h-full object-cover filter brightness-[0.2]"
             />
             <div className="absolute inset-0 bg-slate-900/80"></div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-white mb-4">Why Homeowners Trust Us</h2>
            <p className="text-slate-300 max-w-2xl mx-auto text-lg">Uncompromising quality, complete transparency, and peace of mind at every step.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <Home size={32} />, title: "End-to-End Solution", desc: "From plot acquisition to final handover, we handle every aspect of your construction journey.", color: "text-blue-500" },
              { icon: <Ruler size={32} />, title: "100% Transparent BOQ", desc: "Every nut, bolt, and material type documented. No hidden costs, no last-minute shocks.", color: "text-purple-500" },
              { icon: <Hammer size={32} />, title: "Superior Quality", desc: "Engineered beyond NBC norms with better materials and 120+ quality checks.", color: "text-orange-500" }
            ].map((feature, idx) => (
              <div key={idx} className="neu-flat p-10 rounded-3xl hover:translate-y-[-10px] transition-transform duration-300 group relative overflow-hidden">
                 {/* Abstract Shape Background */}
                 <div className="absolute -right-10 -top-10 w-32 h-32 bg-slate-200/50 rounded-full blur-2xl group-hover:bg-blue-200/50 transition-colors"></div>
                
                <div className={`neu-icon-btn w-20 h-20 rounded-full mb-8 ${feature.color} group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-700 mb-4">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Project Showcase Section */}
      <ProjectShowcase />

      {/* Process Section */}
      <section id="how-it-works">
        <ProcessTimeline />
      </section>

      {/* Estimator Section */}
      <section id="estimator" className="py-24 relative">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <span className="neu-pressed px-4 py-2 rounded-full text-blue-600 font-bold text-sm tracking-wider uppercase mb-4 inline-block">Pricing Engine</span>
            <h2 className="text-4xl font-extrabold text-slate-700">Calculate Your Investment</h2>
          </div>
          <CostEstimator />
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 bg-[#E0E5EC]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="neu-pressed p-10 rounded-3xl mb-12 flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
               <h3 className="text-2xl font-bold text-slate-700 mb-2">Ready to start building?</h3>
               <p className="text-slate-500">Book a free consultation with our expert architects today.</p>
            </div>
            <button className="neu-flat px-8 py-4 rounded-xl font-bold text-blue-600 hover:text-blue-700 active:scale-95 transition-all">
              Schedule Call
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-slate-300 pt-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-2 mb-6">
                <Building2 size={32} className="text-blue-600" />
                <span className="text-2xl font-extrabold text-slate-700">Brick<span className="text-blue-500">&</span>Bolt</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Reinventing construction with technology and transparency.
              </p>
            </div>
            
            {[
              { title: "Company", links: ["About", "Careers", "Blog"] },
              { title: "Services", links: ["Construction", "Interiors", "Planning"] },
              { title: "Legal", links: ["Privacy", "Terms", "Sitemap"] }
            ].map((col, idx) => (
               <div key={idx}>
                 <h4 className="font-bold text-slate-800 mb-6 uppercase tracking-wider text-sm">{col.title}</h4>
                 <ul className="space-y-4 text-sm text-slate-500 font-medium">
                   {col.links.map(link => (
                     <li key={link}><a href="#" className="hover:text-blue-600 transition-colors">{link}</a></li>
                   ))}
                 </ul>
               </div>
            ))}
          </div>
          
          <div className="mt-16 text-center text-slate-400 text-sm font-medium">
            &copy; 2024 Brick & Bolt. Crafted with precision.
          </div>
        </div>
      </footer>

      {/* AI Chat Widget */}
      <ChatWidget />
    </div>
  );
};

export default App;