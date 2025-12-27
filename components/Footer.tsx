
import React from 'react';
import { Logo } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#051A14] border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <Logo />
            <span className="font-bold tracking-widest text-lg">STARBUCKS</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Designing the future of coffee through regenerative practices and minimalist innovation.
          </p>
        </div>
        
        <div>
          <h4 className="text-[#B87333] uppercase text-xs tracking-widest mb-6 font-bold">Innovation</h4>
          <ul className="space-y-4 text-sm text-white/80">
            <li className="hover:text-white cursor-pointer transition-colors">Vertical Farming</li>
            <li className="hover:text-white cursor-pointer transition-colors">Zero-Emission Roasting</li>
            <li className="hover:text-white cursor-pointer transition-colors">Quantum Sourcing</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#B87333] uppercase text-xs tracking-widest mb-6 font-bold">Heritage</h4>
          <ul className="space-y-4 text-sm text-white/80">
            <li className="hover:text-white cursor-pointer transition-colors">The Siren Story</li>
            <li className="hover:text-white cursor-pointer transition-colors">Farmer Equity</li>
            <li className="hover:text-white cursor-pointer transition-colors">Global Impact</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#B87333] uppercase text-xs tracking-widest mb-6 font-bold">Inquiries</h4>
          <p className="text-sm text-white/80 mb-4">Subscribe to the Lunar Newsletter</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Email" 
              className="bg-white/5 border border-white/10 px-4 py-2 text-sm focus:outline-none focus:border-[#B87333] w-full"
            />
            <button className="bg-[#B87333] px-4 text-white hover:bg-[#A66222] transition-colors">→</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-white/40 uppercase tracking-[0.2em]">
        <p>© 2025 Starbucks Eco-Futurism Group. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Sustainability Report</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
