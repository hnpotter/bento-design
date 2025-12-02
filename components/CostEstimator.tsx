import React, { useState, useMemo } from 'react';
import { PackageType, PackageDetails, CostBreakdown } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Check, CheckCircle2, Crown, Sparkles, Star } from 'lucide-react';

const PACKAGES: PackageDetails[] = [
  {
    type: PackageType.BASIC,
    pricePerSqFt: 1650,
    description: "Essential quality for budget-friendly homes.",
    features: ["Standard Cement", "Standard Steel", "Basic Tiles"],
    color: "bg-emerald-500",
    accent: "text-emerald-600",
    border: "border-emerald-200"
  },
  {
    type: PackageType.CLASSIC,
    pricePerSqFt: 1850,
    description: "The most popular choice for modern families.",
    features: ["Premium Cement", "Fe550 Steel", "Vitrified Tiles", "Modular Kitchen"],
    color: "bg-orange-500",
    accent: "text-orange-600",
    border: "border-orange-200"
  },
  {
    type: PackageType.PREMIUM,
    pricePerSqFt: 2200,
    description: "Superior finishes and top-tier materials.",
    features: ["Top-tier Cement", "Fe550D Steel", "Italian Marble", "Smart Home"],
    color: "bg-purple-500",
    accent: "text-purple-600",
    border: "border-purple-200"
  },
];

const COLORS = ['#4D7BF3', '#22C55E', '#F59E0B'];

const CostEstimator: React.FC = () => {
  const [area, setArea] = useState<number>(1200);
  const [selectedPackage, setSelectedPackage] = useState<PackageDetails>(PACKAGES[1]);
  const [location, setLocation] = useState<string>('Bangalore');

  const breakdown: CostBreakdown = useMemo(() => {
    const total = area * selectedPackage.pricePerSqFt;
    return {
      materials: total * 0.65,
      labor: total * 0.25,
      services: total * 0.10,
      total
    };
  }, [area, selectedPackage]);

  const chartData = [
    { name: 'Materials', value: breakdown.materials },
    { name: 'Labor', value: breakdown.labor },
    { name: 'Services', value: breakdown.services },
  ];

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="neu-flat rounded-[3rem] p-8 md:p-12 relative overflow-hidden">
      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(#4D7BF3 1px, transparent 1px), linear-gradient(90deg, #4D7BF3 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>

       <div className="flex flex-col lg:flex-row gap-12 relative z-10">
        {/* Background Blobs */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        {/* Controls Section */}
        <div className="w-full lg:w-1/2 space-y-10">
          
          {/* Location Select */}
          <div>
            <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-wide ml-2">Location</label>
            <div className="relative">
               <select 
                className="neu-pressed w-full p-4 rounded-xl text-slate-700 font-bold outline-none focus:ring-2 focus:ring-blue-400/50 appearance-none bg-[#E0E5EC]"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Mysore">Mysore</option>
                <option value="Pune">Pune</option>
                <option value="Delhi">Delhi NCR</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                ▼
              </div>
            </div>
          </div>

          {/* Area Slider */}
          <div>
            <div className="flex justify-between items-center mb-4 px-2">
              <label className="text-sm font-bold text-slate-500 uppercase tracking-wide">Area</label>
              <span className="neu-pressed px-4 py-1 rounded-full text-blue-600 font-black">{area} sq.ft</span>
            </div>
            <div className="px-2">
              <input 
                type="range" 
                min="500" 
                max="5000" 
                step="50" 
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="flex justify-between text-xs font-bold text-slate-400 mt-3 px-2">
              <span>500</span>
              <span>5000</span>
            </div>
          </div>

          {/* Package Selection */}
          <div>
            <label className="block text-sm font-bold text-slate-500 mb-4 uppercase tracking-wide ml-2">Package Tier</label>
            <div className="flex flex-col gap-4">
              {PACKAGES.map((pkg) => {
                const isSelected = selectedPackage.type === pkg.type;
                return (
                  <div 
                    key={pkg.type}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 relative group overflow-hidden border-2 ${
                      isSelected ? `neu-pressed ${pkg.border}` : 'neu-flat hover:transform hover:-translate-y-1 border-transparent'
                    }`}
                  >
                    {/* Popular Badge for Classic */}
                    {pkg.type === PackageType.CLASSIC && (
                        <div className="absolute top-0 right-0">
                            <div className="bg-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-md flex items-center gap-1">
                                <Sparkles size={10} fill="white" /> POPULAR
                            </div>
                        </div>
                    )}
                     {/* Premium Badge */}
                     {pkg.type === PackageType.PREMIUM && (
                        <div className="absolute top-0 right-0">
                            <div className="bg-purple-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-md flex items-center gap-1">
                                <Crown size={10} fill="white" /> LUXURY
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between items-center relative z-10">
                      <div className="flex items-center gap-4">
                         <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${isSelected ? 'neu-flat scale-110' : 'neu-pressed'} ${isSelected ? pkg.accent : 'text-slate-400'}`}>
                           {pkg.type === PackageType.BASIC && <Star size={24} className={isSelected ? "fill-emerald-500" : ""} />}
                           {pkg.type === PackageType.CLASSIC && <Sparkles size={24} className={isSelected ? "fill-orange-500" : ""} />}
                           {pkg.type === PackageType.PREMIUM && <Crown size={24} className={isSelected ? "fill-purple-500" : ""} />}
                         </div>
                         <div>
                            <h4 className={`font-black text-lg ${isSelected ? pkg.accent : 'text-slate-600'}`}>{pkg.type}</h4>
                            <p className="text-xs text-slate-500 font-semibold max-w-[180px] leading-tight">{pkg.description}</p>
                         </div>
                      </div>
                      <div className="text-right">
                          <span className={`font-black text-xl block ${isSelected ? pkg.accent : 'text-slate-700'}`}>₹{pkg.pricePerSqFt}</span>
                          <span className="text-xs text-slate-400 font-bold uppercase">Per Sq.Ft</span>
                      </div>
                    </div>
                    
                    {/* Animated Side Bar */}
                    {isSelected && <div className={`absolute top-0 left-0 w-1.5 h-full ${pkg.color}`}></div>}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="w-full lg:w-1/2">
          <div className="neu-flat h-full rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full pointer-events-none"></div>
             
             <div>
                <h3 className="text-2xl font-black text-slate-700 mb-8 text-center">Cost Breakdown</h3>
                <div className="h-64 w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} style={{filter: 'drop-shadow(3px 3px 6px rgba(0,0,0,0.15))'}} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{ 
                          backgroundColor: '#E0E5EC', 
                          borderRadius: '12px', 
                          border: 'none', 
                          boxShadow: '6px 6px 12px #a3b1c6, -6px -6px 12px #ffffff',
                          color: '#4A5568',
                          fontWeight: 'bold'
                        }}
                      />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  {/* Center Text */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none pb-8">
                     <span className="block text-xs font-bold text-slate-400 uppercase">Total</span>
                     <span className="block text-lg font-black text-slate-700">Estimate</span>
                  </div>
                </div>
                
                <div className="mt-8 space-y-3">
                   {selectedPackage.features.map((feature, idx) => (
                     <div key={idx} className="flex items-center text-sm font-semibold text-slate-600 bg-[#E0E5EC] px-4 py-2 rounded-lg neu-pressed">
                        <Check size={14} className="text-green-500 mr-3 flex-shrink-0" />
                        <span>{feature}</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="mt-8 pt-8 border-t border-slate-300/50">
               <div className="flex justify-between items-end mb-6">
                 <span className="text-slate-500 font-bold uppercase text-sm">Estimated Total</span>
                 <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                   {formatCurrency(breakdown.total)}
                 </span>
               </div>
               <button className="w-full neu-flat bg-blue-600 text-white py-4 rounded-2xl font-bold hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center group relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 opacity-90"></div>
                 <span className="relative z-10 flex items-center">
                   Book Free Consultation
                   <CheckCircle2 size={20} className="ml-2" />
                 </span>
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostEstimator;