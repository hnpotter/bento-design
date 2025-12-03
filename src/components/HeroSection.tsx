import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-zinc-50 pt-24 pb-12 px-4 md:px-8 flex flex-col justify-center relative overflow-hidden">
      {/* Architectural Grid Background */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', 
             backgroundSize: '60px 60px' 
           }}>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 h-full">
          
          {/* Block 1: Main Headline (Large Bento) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-zinc-200 flex flex-col justify-between min-h-[400px] relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-50">
               <ArrowUpRight size={32} className="text-zinc-300 group-hover:text-blue-600 transition-colors duration-500" />
            </div>
            
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 mb-6">
                <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                <span className="text-xs font-mono font-medium text-zinc-600 uppercase tracking-wider">System V2.0 Live</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold text-zinc-900 leading-[0.95] tracking-tight mb-6">
                Build with <br/>
                <span className="text-zinc-400">Absolute</span> Precision.
              </h1>
              
              <p className="text-lg text-zinc-500 font-medium max-w-lg leading-relaxed">
                We've replaced chaotic construction with an engineering-first approach. Real-time tracking, zero cost overruns, and 100% transparency.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="bg-zinc-900 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 hover:bg-zinc-800 transition-all active:scale-95">
                Start Your Estimate <ArrowRight size={18} />
              </button>
              <button className="px-8 py-4 rounded-xl font-semibold text-zinc-600 hover:bg-zinc-100 transition-all border border-zinc-200">
                View Case Studies
              </button>
            </div>
          </motion.div>

          {/* Block 2: Visual / 3D Placeholder (Right Side) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4 bg-zinc-900 rounded-[2rem] p-8 text-white flex flex-col justify-between relative overflow-hidden min-h-[400px]"
          >
             {/* Abstract architectural lines */}
             <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                   <path d="M0 100 L100 0" stroke="white" strokeWidth="0.5" />
                   <path d="M20 100 L100 20" stroke="white" strokeWidth="0.5" />
                   <path d="M40 100 L100 40" stroke="white" strokeWidth="0.5" />
                </svg>
             </div>

             <div className="relative z-10">
               <span className="font-mono text-zinc-400 text-xs uppercase tracking-widest">Live Site Status</span>
               <div className="mt-2 flex items-baseline gap-1">
                 <span className="text-4xl font-display font-bold">142</span>
                 <span className="text-zinc-400 font-medium">Active Projects</span>
               </div>
             </div>

             <div className="relative z-10 mt-auto">
               <div className="bg-zinc-800/50 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                 <div className="flex items-center gap-3 mb-3">
                   <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                     <CheckCircle2 size={20} />
                   </div>
                   <div>
                     <p className="text-sm font-bold">Quality Check Passed</p>
                     <p className="text-xs text-zinc-400">Project #8842 • 2 mins ago</p>
                   </div>
                 </div>
                 <div className="h-1 w-full bg-zinc-700 rounded-full overflow-hidden">
                   <div className="h-full bg-green-500 w-[85%]"></div>
                 </div>
               </div>
             </div>
          </motion.div>

          {/* Block 3: Stat 1 */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="lg:col-span-3 bg-white rounded-[2rem] p-8 border border-zinc-200 hover:border-blue-500/50 transition-colors group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-3xl font-display font-bold text-zinc-900 mb-1">15 Yrs</h3>
            <p className="text-sm text-zinc-500 font-medium">Structural Warranty</p>
          </motion.div>

          {/* Block 4: Stat 2 */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.3 }}
             className="lg:col-span-3 bg-white rounded-[2rem] p-8 border border-zinc-200 hover:border-purple-500/50 transition-colors group"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
              <Star size={24} />
            </div>
            <h3 className="text-3xl font-display font-bold text-zinc-900 mb-1">4.9/5</h3>
            <p className="text-sm text-zinc-500 font-medium">Customer Rating</p>
          </motion.div>

          {/* Block 5: Wide CTA / Social Proof */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.4 }}
             className="lg:col-span-6 bg-zinc-100 rounded-[2rem] p-8 border border-zinc-200 flex items-center justify-between overflow-hidden relative"
          >
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Trusted by 150+ Families</h3>
              <div className="flex -space-x-3">
                 {[1,2,3,4,5].map(i => (
                   <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-zinc-300 overflow-hidden">
                     <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all" />
                   </div>
                 ))}
                 <div className="w-10 h-10 rounded-full border-2 border-white bg-zinc-900 text-white flex items-center justify-center text-xs font-bold">
                   +100
                 </div>
              </div>
            </div>
            <ArrowRight size={32} className="text-zinc-300" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
