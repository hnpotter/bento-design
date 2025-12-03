import React from 'react';
import { FileCheck, Shovel, BrickWall, PaintBucket, KeyRound, ChevronRight, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: <FileCheck size={28} />,
    title: "Consultation",
    desc: "Vision & Budget",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    shadow: "shadow-blue-200"
  },
  {
    icon: <Shovel size={28} />,
    title: "Design & Approvals",
    desc: "Architecture + Blueprints",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    shadow: "shadow-purple-200"
  },
  {
    icon: <BrickWall size={28} />,
    title: "Construction",
    desc: "Foundation to Structure",
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    shadow: "shadow-orange-200"
  },
  {
    icon: <PaintBucket size={28} />,
    title: "Interiors",
    desc: "Premium Finishing",
    color: "text-pink-600",
    bg: "bg-pink-50",
    border: "border-pink-200",
    shadow: "shadow-pink-200"
  },
  {
    icon: <KeyRound size={28} />,
    title: "Handover",
    desc: "Warranty Activation",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    shadow: "shadow-emerald-200"
  }
];

const ProcessTimeline: React.FC = () => {
  return (
    <div className="py-24 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[#E0E5EC] z-0"></div>
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4A5568 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      {/* Colorful Side Accents */}
      <div className="absolute top-40 left-0 w-2 h-32 bg-gradient-to-b from-blue-400 to-purple-400 rounded-r-full"></div>
      <div className="absolute bottom-40 right-0 w-2 h-32 bg-gradient-to-b from-orange-400 to-pink-400 rounded-l-full"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/60 shadow-sm mb-4 backdrop-blur-sm">
            <Sparkles size={14} className="text-yellow-500" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Seamless Execution</span>
          </div>
          <h2 className="text-4xl font-extrabold text-slate-700 mb-4">Your Journey, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Stress-Free</span></h2>
          <p className="text-slate-500 font-medium">From first meeting to final key handover.</p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) - Colorful Gradient */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-3 bg-gradient-to-r from-blue-200 via-purple-200 via-orange-200 via-pink-200 to-emerald-200 rounded-full -z-0 opacity-50"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                
                {/* Node */}
                <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 group-hover:-translate-y-2 mb-8 bg-[#E0E5EC] border-4 ${step.border} relative shadow-lg group-hover:shadow-xl`}>
                  <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity ${step.bg}`}></div>
                  <div className={`relative z-10 ${step.color} transform group-hover:scale-110 transition-transform duration-300`}>
                    {step.icon}
                  </div>
                  
                  {/* Small Indicator Dot */}
                  <div className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full ${step.bg.replace('bg-', 'bg-opacity-100 bg-').replace('50', '500')} border-2 border-[#E0E5EC]`}></div>
                </div>

                {/* Content */}
                <div className="neu-flat px-6 py-6 rounded-2xl w-full h-full hover:neu-pressed transition-all duration-300 relative overflow-hidden group-hover:border-t-4" style={{ borderColor: step.color.replace('text-', '') }}>
                   {/* Top Ribbon Bar on Hover */}
                   <div className={`absolute top-0 left-0 w-full h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${step.bg.replace('bg-', 'bg-opacity-100 bg-').replace('50', '500')}`}></div>

                   <div className={`w-8 h-8 rounded-full ${step.bg} ${step.color} font-bold flex items-center justify-center mx-auto mb-3 text-sm shadow-sm border border-white/50`}>
                     {idx + 1}
                   </div>
                   <h3 className="font-bold text-lg text-slate-700 mb-1">{step.title}</h3>
                   <p className="text-sm text-slate-500 font-semibold">{step.desc}</p>
                </div>

                {/* Mobile Connector */}
                {idx < steps.length - 1 && (
                  <div className="md:hidden my-4 text-slate-300">
                    <ChevronRight size={24} className="rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessTimeline;