import React from 'react';
import { ArrowUpRight, Twitter, Linkedin, Instagram, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white">
                <span className="font-display font-bold text-lg">B</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-zinc-900">
                BOLT<span className="text-zinc-400">.</span>
              </span>
            </div>
            <p className="text-zinc-500 mb-8 max-w-sm">
              Reinventing construction with Swiss precision and digital transparency. 
              Building the future, one block at a time.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 hover:bg-zinc-900 hover:text-white transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="md:col-span-2">
            <h4 className="font-display font-bold text-zinc-900 mb-6">Platform</h4>
            <ul className="space-y-4">
              {['Projects', 'Cost Estimator', 'Live Feed', 'Technology'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-medium">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="md:col-span-2">
            <h4 className="font-display font-bold text-zinc-900 mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Press', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-medium">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4">
            <h4 className="font-display font-bold text-zinc-900 mb-6">Stay Updated</h4>
            <p className="text-zinc-500 text-sm mb-4">
              Receive the latest updates on construction tech and market trends.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-zinc-900 transition-colors"
              />
              <button className="bg-zinc-900 text-white px-4 py-3 rounded-lg hover:bg-zinc-800 transition-colors">
                <ArrowUpRight size={20} />
              </button>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-400 text-sm font-medium">
            © 2024 Bolt Construction Tech. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-400 hover:text-zinc-900 text-sm font-medium">Privacy Policy</a>
            <a href="#" className="text-zinc-400 hover:text-zinc-900 text-sm font-medium">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
