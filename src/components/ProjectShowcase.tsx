import React from 'react';
import { ArrowUpRight, MapPin, Bed, Bath, Square, Star, Trophy, Leaf, Calendar } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: "The Azure Villa",
    location: "Bangalore, KA",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800",
    specs: { beds: 4, baths: 5, area: "4,200" },
    tags: ["Premium", "Completed"],
    tagColor: "bg-amber-500",
    tagIcon: <Trophy size={12} className="text-white" />
  },
  {
    id: 2,
    title: "Modernist Haven",
    location: "Hyderabad, TS",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    specs: { beds: 3, baths: 3, area: "2,800" },
    tags: ["Luxury", "Ongoing"],
    tagColor: "bg-purple-600",
    tagIcon: <Star size={12} className="text-white" />
  },
  {
    id: 3,
    title: "Greenfield Estate",
    location: "Mysore, KA",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    specs: { beds: 5, baths: 6, area: "5,500" },
    tags: ["Eco-Friendly", "Completed"],
    tagColor: "bg-emerald-600",
    tagIcon: <Leaf size={12} className="text-white" />
  }
];

const ProjectShowcase: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#E0E5EC]">
      {/* Background Pattern/Gradient */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(77,123,243,0.1),_transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(139,92,246,0.1),_transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
                <span className="neu-pressed px-4 py-2 rounded-full text-blue-600 font-bold text-sm tracking-wider uppercase mb-4 inline-block border-l-4 border-blue-500">
                    Our Portfolio
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-700 leading-tight">
                    Homes Built With <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Emotion & Engineering</span>
                </h2>
            </div>
            <button className="neu-flat px-6 py-3 rounded-xl font-bold text-slate-600 hover:text-blue-600 transition-all flex items-center gap-2 group">
                View All Projects <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {PROJECTS.map((project, idx) => (
                <div 
                    key={project.id} 
                    className={`group relative rounded-[2.5rem] p-4 neu-flat transition-all duration-500 hover:-translate-y-2
                        ${idx === 0 ? 'lg:col-span-8' : 'lg:col-span-4'}
                    `}
                >
                    {/* Colored Top Border/Ribbon Effect */}
                    <div className={`absolute top-8 left-1/2 transform -translate-x-1/2 w-1/3 h-1 rounded-full ${project.tagColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                    {/* Image Container with "Pressed" effect for depth */}
                    <div className="h-[400px] w-full rounded-[2rem] overflow-hidden neu-pressed relative">
                        <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        
                        {/* Glassmorphism Overlay on Hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                             <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <button className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold text-sm shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
                                    View Case Study <ArrowUpRight size={16} />
                                </button>
                             </div>
                        </div>
                        
                        {/* Floating Status Tag with Ribbon Style */}
                        <div className="absolute top-6 left-0">
                            <div className={`${project.tagColor} text-white px-6 py-2 rounded-r-full shadow-lg flex items-center gap-2 transform transition-transform duration-300 group-hover:translate-x-2`}>
                                {project.tagIcon}
                                <span className="text-xs font-bold uppercase tracking-wide">{project.tags[0]}</span>
                            </div>
                        </div>

                        {/* Secondary Tag (Status) */}
                        <div className="absolute top-6 right-6 neu-glass px-3 py-1.5 rounded-lg backdrop-blur-md border border-white/20">
                            <div className="flex items-center gap-1.5">
                                <div className={`w-2 h-2 rounded-full ${project.tags[1] === 'Completed' ? 'bg-green-500' : 'bg-blue-500'} animate-pulse`}></div>
                                <span className="text-[10px] font-bold text-white uppercase tracking-wider">{project.tags[1]}</span>
                            </div>
                        </div>
                    </div>

                    {/* Content Card - Partially overlapping or sitting below */}
                    <div className="mt-6 px-2 pb-2 relative">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-700 mb-1 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                                <div className="flex items-center text-slate-500 text-sm font-semibold">
                                    <MapPin size={16} className="mr-1 text-blue-500" />
                                    {project.location}
                                </div>
                            </div>
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transform transition-transform duration-300 group-hover:rotate-45 ${project.tagColor}`}>
                                <ArrowUpRight size={24} />
                            </div>
                        </div>

                        <div className="flex items-center gap-3 text-slate-500 text-sm font-medium overflow-x-auto pb-2 scrollbar-hide">
                            <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 whitespace-nowrap">
                                <Bed size={14} className="text-slate-400" /> {project.specs.beds} Beds
                            </div>
                            <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 whitespace-nowrap">
                                <Bath size={14} className="text-slate-400" /> {project.specs.baths} Baths
                            </div>
                            <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 whitespace-nowrap">
                                <Square size={14} className="text-slate-400" /> {project.specs.area} sq.ft
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
      
      {/* Wavy Separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-[calc(100%+1.3px)] h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-[#E0E5EC]"></path>
        </svg>
      </div>
    </section>
  );
};

export default ProjectShowcase;
