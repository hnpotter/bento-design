import React from 'react';
import { motion } from 'framer-motion';
import { Radio, MapPin, Calendar, Camera, AlertCircle, CheckCircle2, Clock, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

const LiveProjectFeed = () => {
  const projects = [
    { id: 1, name: "Villa Aristo", location: "Whitefield, BLR", status: "live", progress: 65 },
    { id: 2, name: "Skyline Heights", location: "Gachibowli, HYD", status: "live", progress: 32 },
    { id: 3, name: "Green Valley", location: "Kochi, KER", status: "paused", progress: 12 },
  ];

  const logs = [
    { time: "10:42 AM", event: "Concrete Pour Completed", project: "Villa Aristo", type: "success" },
    { time: "09:15 AM", event: "Site Inspection: Passed", project: "Skyline Heights", type: "success" },
    { time: "08:30 AM", event: "Material Delivery: Steel", project: "Villa Aristo", type: "info" },
    { time: "Yesterday", event: "Foundation Layout Marked", project: "Green Valley", type: "info" },
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white border-t border-zinc-100">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span className="text-red-500 font-mono text-sm font-bold tracking-widest uppercase">Live Network</span>
            </div>
            <h2 className="text-4xl font-display font-bold text-zinc-900">
              The Digital Twin.
            </h2>
            <p className="text-zinc-500 mt-2 max-w-md">
              Monitor progress from anywhere. Our proprietary tech stack keeps you connected to the site, 24/7.
            </p>
          </div>
          
          <button className="px-6 py-3 rounded-lg border border-zinc-200 text-zinc-600 font-medium hover:bg-zinc-50 transition-colors text-sm flex items-center gap-2">
            <MapPin size={16} /> View Global Map
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[600px]">
          
          {/* Left: Project List */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-zinc-50 rounded-2xl p-6 border border-zinc-200 flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-zinc-900">Active Sites</h3>
              <span className="bg-zinc-200 text-zinc-600 text-xs font-bold px-2 py-1 rounded-full">3</span>
            </div>
            
            <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
              {projects.map((p) => (
                <div 
                  key={p.id} 
                  className={cn(
                    "p-4 rounded-xl border transition-all cursor-pointer group",
                    p.id === 1 
                      ? "bg-white border-zinc-300 shadow-sm" 
                      : "bg-transparent border-transparent hover:bg-zinc-100"
                  )}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-zinc-800">{p.name}</span>
                    {p.status === 'live' && (
                      <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-zinc-500 mb-3">
                    <MapPin size={12} /> {p.location}
                  </div>
                  <div className="w-full bg-zinc-200 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-zinc-900 rounded-full transition-all duration-1000" 
                      style={{ width: `${p.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-auto pt-6 border-t border-zinc-200">
              <button className="w-full py-2 text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center justify-center gap-2">
                View All Projects <MoreHorizontal size={16} />
              </button>
            </div>
          </motion.div>

          {/* Center: Live Feed Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-6 bg-zinc-900 rounded-2xl relative overflow-hidden group"
          >
            {/* Fake Video Feed UI */}
            <div className="absolute top-6 left-6 z-20 flex items-center gap-3">
              <div className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded animate-pulse">
                LIVE
              </div>
              <span className="text-white/70 text-sm font-mono">CAM-04 // MAIN_ELEVATION</span>
            </div>

            <div className="absolute top-6 right-6 z-20 text-white/70 text-sm font-mono">
              {new Date().toLocaleTimeString()}
            </div>

            {/* Placeholder for Video/Image */}
            <div className="absolute inset-0 bg-zinc-800">
               {/* Grid overlay */}
               <div 
                 className="absolute inset-0 opacity-20"
                 style={{ 
                    backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', 
                    backgroundSize: '40px 40px' 
                 }}
               ></div>
               
               {/* Abstract House Wireframe */}
               <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <svg width="400" height="400" viewBox="0 0 200 200" fill="none" stroke="white" strokeWidth="1">
                    <path d="M20 100 L100 20 L180 100" />
                    <rect x="30" y="100" width="140" height="80" />
                    <rect x="80" y="130" width="40" height="50" />
                    <circle cx="100" cy="60" r="10" />
                  </svg>
               </div>

               {/* Scanning Line Animation */}
               <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.5)] animate-[scan_4s_ease-in-out_infinite]"></div>
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent z-20 flex justify-between items-end">
              <div>
                 <h4 className="text-white font-bold text-lg">Villa Aristo - Sector 4</h4>
                 <p className="text-zinc-400 text-sm">Foundation Stage • Day 42</p>
              </div>
              <div className="flex gap-3">
                 <button className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm">
                   <Camera size={20} />
                 </button>
                 <button className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm">
                   <AlertCircle size={20} />
                 </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Activity Log */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 bg-white rounded-2xl p-6 border border-zinc-200 flex flex-col"
          >
             <div className="flex items-center gap-2 mb-6 text-zinc-400">
               <Clock size={18} />
               <span className="text-xs font-mono uppercase tracking-widest">Site Activity</span>
             </div>

             <div className="space-y-6 relative">
               {/* Timeline Line */}
               <div className="absolute left-2 top-2 bottom-2 w-px bg-zinc-100"></div>

               {logs.map((log, i) => (
                 <div key={i} className="relative pl-8 group">
                   <div className={cn(
                     "absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 bg-white z-10",
                     log.type === 'success' ? "border-green-500" : "border-blue-500"
                   )}></div>
                   
                   <div className="flex justify-between items-start mb-1">
                     <span className="text-xs font-mono text-zinc-400">{log.time}</span>
                   </div>
                   <p className="text-sm font-medium text-zinc-900 leading-tight mb-1">
                     {log.event}
                   </p>
                   <p className="text-xs text-zinc-500">
                     {log.project}
                   </p>
                 </div>
               ))}
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default LiveProjectFeed;
