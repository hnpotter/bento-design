import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Ruler, Hammer, Key, ArrowDown } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Digital Blueprinting",
    description: "We digitize every inch of your plot. AI-driven layouts optimize for light, ventilation, and Vaastu compliance.",
    icon: FileText,
  },
  {
    id: 2,
    title: "Permit Velocity",
    description: "Automated regulatory checks ensuring 3x faster approvals from local authorities.",
    icon: Ruler,
  },
  {
    id: 3,
    title: "Precision Assembly",
    description: "Prefabricated modules meet on-site craftsmanship. Zero tolerance for errors.",
    icon: Hammer,
  },
  {
    id: 4,
    title: "The Handover",
    description: "A 320-point quality check before you get the keys. Includes a digital manual for your home.",
    icon: Key,
  },
];

const ProcessWorkflow = () => {
  return (
    <section className="py-24 px-4 md:px-8 bg-zinc-900 text-white relative overflow-hidden">
      
      {/* Background Patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white to-transparent border-r border-dashed border-white/50"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <span className="font-mono text-blue-500 uppercase tracking-widest text-sm">The Protocol</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4">
            From Concept to <span className="text-zinc-500">Concrete.</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-zinc-800 -translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
              >
                {/* Content Side */}
                <div className={`flex-1 text-center ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="inline-block p-3 rounded-2xl bg-zinc-800 mb-4 md:hidden">
                    <step.icon size={24} className="text-blue-500" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3">{step.title}</h3>
                  <p className="text-zinc-400 leading-relaxed max-w-md mx-auto md:mx-0">
                    {step.description}
                  </p>
                </div>

                {/* Center Node */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-zinc-900 border-4 border-zinc-800 flex items-center justify-center relative group">
                    <div className="absolute inset-0 rounded-full bg-blue-600 opacity-0 group-hover:opacity-20 transition-opacity blur-lg"></div>
                    <span className="font-mono font-bold text-zinc-500 group-hover:text-white transition-colors">0{step.id}</span>
                    
                    {/* Icon for desktop - floating next to number */}
                    <div className={`hidden md:flex absolute top-1/2 -translate-y-1/2 w-16 h-16 bg-zinc-800/50 backdrop-blur-md border border-zinc-700 rounded-2xl items-center justify-center text-blue-500 transition-all duration-500 opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-90 ${index % 2 === 0 ? 'right-16' : 'left-16'}`}>
                      <step.icon size={24} />
                    </div>
                  </div>
                </div>

                {/* Empty Side for Balance */}
                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>

          {/* Final CTA Node */}
          <motion.div 
             initial={{ scale: 0 }}
             whileInView={{ scale: 1 }}
             viewport={{ once: true }}
             className="flex justify-center mt-24 relative z-10"
          >
             <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-500 transition-all active:scale-95 shadow-[0_0_40px_rgba(37,99,235,0.3)]">
               Start Your Build
             </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProcessWorkflow;
