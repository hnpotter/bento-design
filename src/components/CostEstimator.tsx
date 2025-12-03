import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Check, Info, ArrowRight, RefreshCcw, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const PACKAGES = [
  { 
    id: 'standard', 
    name: 'Standard', 
    pricePerSqFt: 1650, 
    color: 'bg-zinc-200', 
    textColor: 'text-zinc-900',
    features: ['Vitrified Tiles', 'Standard Sanitary', 'Asian Paints Tractor', 'Teak Main Door'] 
  },
  { 
    id: 'premium', 
    name: 'Premium', 
    pricePerSqFt: 2100, 
    color: 'bg-blue-600', 
    textColor: 'text-white',
    features: ['Italian Marble Flooring', 'Kohler/Jaguar', 'Royal Emulsion', 'Teak Wood Frames']
  },
  { 
    id: 'luxury', 
    name: 'Luxury', 
    pricePerSqFt: 2800, 
    color: 'bg-zinc-900', 
    textColor: 'text-white',
    features: ['Imported Marble', 'Grohe/Toto', 'Texture Paint', 'Burma Teak']
  },
];

const CostEstimator = () => {
  const [area, setArea] = useState(1500);
  const [floors, setFloors] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState(PACKAGES[1]); // Default Premium

  // Calculate total cost
  const totalCost = useMemo(() => {
    return area * floors * selectedPackage.pricePerSqFt;
  }, [area, floors, selectedPackage]);

  // Format currency (Indian Rupee for this context, or generic USD)
  // Assuming INR based on previous context of "bricknbolt" competitor (India based)
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section className="py-24 px-4 md:px-8 bg-zinc-50 relative overflow-hidden">
       {/* Background Grid */}
       <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', 
             backgroundSize: '24px 24px' 
           }}>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="mb-12 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-zinc-900 mb-4">
            Transparent Pricing.<br/>
            <span className="text-zinc-400">No Hidden Costs.</span>
          </h2>
          <p className="text-zinc-500 text-lg max-w-xl">
            Configure your dream project with our real-time estimator. 
            Precision engineering meets precise budgeting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Area Slider Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-200"
            >
              <div className="flex justify-between items-end mb-6">
                <label className="text-sm font-mono text-zinc-500 uppercase tracking-wider">Total Build Area</label>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-bold text-zinc-900">{area}</span>
                  <span className="text-zinc-400 font-medium">sq.ft</span>
                </div>
              </div>
              
              <input 
                type="range" 
                min="500" 
                max="10000" 
                step="100"
                value={area}
                onChange={(e) => setArea(parseInt(e.target.value))}
                className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between mt-2 text-xs text-zinc-400 font-mono">
                <span>500 sq.ft</span>
                <span>10,000 sq.ft</span>
              </div>
            </motion.div>

            {/* Package Selection */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-200"
            >
              <label className="text-sm font-mono text-zinc-500 uppercase tracking-wider block mb-6">Select Package</label>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg)}
                    className={cn(
                      "relative p-6 rounded-2xl text-left transition-all duration-300 border",
                      selectedPackage.id === pkg.id 
                        ? "border-zinc-900 ring-1 ring-zinc-900 bg-zinc-50" 
                        : "border-zinc-200 hover:border-zinc-300 bg-white"
                    )}
                  >
                    {selectedPackage.id === pkg.id && (
                      <div className="absolute top-4 right-4 text-blue-600">
                        <Check size={18} strokeWidth={3} />
                      </div>
                    )}
                    <div className="font-display font-bold text-lg mb-1">{pkg.name}</div>
                    <div className="text-sm text-zinc-500 font-mono mb-4">₹{pkg.pricePerSqFt}/sq.ft</div>
                    <ul className="space-y-2">
                      {pkg.features.slice(0, 2).map((feature, i) => (
                        <li key={i} className="text-xs text-zinc-600 flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-zinc-300"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </motion.div>

             {/* Floors Control */}
             <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-200 flex items-center justify-between"
            >
               <div>
                 <label className="text-sm font-mono text-zinc-500 uppercase tracking-wider">Number of Floors</label>
                 <p className="text-sm text-zinc-400 mt-1">Ground + Upper Floors</p>
               </div>
               
               <div className="flex items-center gap-6">
                 <button 
                   onClick={() => setFloors(Math.max(1, floors - 1))}
                   className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 active:scale-95 transition-all text-2xl font-medium text-zinc-400 hover:text-zinc-900"
                 >
                   -
                 </button>
                 <span className="text-3xl font-display font-bold w-8 text-center">{floors}</span>
                 <button 
                   onClick={() => setFloors(Math.min(10, floors + 1))}
                   className="w-12 h-12 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-zinc-800 active:scale-95 transition-all text-2xl font-medium"
                 >
                   +
                 </button>
               </div>
            </motion.div>

          </div>

          {/* Right Column: The "Receipt" */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-24"
            >
              <div className="bg-zinc-900 text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/50 to-transparent"></div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8 opacity-70">
                    <Calculator size={20} />
                    <span className="font-mono text-sm tracking-widest uppercase">Estimate Summary</span>
                  </div>

                  <div className="space-y-6 border-b border-white/10 pb-8 mb-8">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Build Area</span>
                      <span className="font-mono">{area} sq.ft</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Package Type</span>
                      <span className="font-mono text-blue-400">{selectedPackage.name}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Floors</span>
                      <span className="font-mono">{floors}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Rate / sq.ft</span>
                      <span className="font-mono">₹{selectedPackage.pricePerSqFt}</span>
                    </div>
                  </div>

                  <div className="mb-10">
                    <span className="block text-zinc-400 text-sm mb-2">Estimated Total Cost</span>
                    <AnimatePresence mode='wait'>
                      <motion.div
                        key={totalCost}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight"
                      >
                        {formatCurrency(totalCost)}
                      </motion.div>
                    </AnimatePresence>
                    <p className="text-xs text-zinc-500 mt-3">*Approximate estimation. Taxes applicable.</p>
                  </div>

                  <button className="w-full bg-white text-zinc-900 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 group">
                    Download Detailed Quote
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <button className="w-full mt-4 py-4 rounded-xl font-medium text-zinc-400 hover:text-white transition-colors flex items-center justify-center gap-2">
                    <RefreshCcw size={16} />
                    Reset Estimator
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CostEstimator;
