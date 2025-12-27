
import React from 'react';
import { ArrowRight, Coffee, ShieldCheck, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center px-6 md:px-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/starbuckshero/1920/1080?grayscale" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051A14] via-[#051A14]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl">
          <p className="text-[#B87333] uppercase tracking-[0.4em] text-xs mb-6 font-bold animate-pulse">
            Future-Proof Rituals
          </p>
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            The Botanical <br />
            <span className="italic text-white/90">Symphony</span>
          </h1>
          <p className="text-xl text-white/60 mb-12 max-w-xl leading-relaxed">
            Experience coffee reimagined through the lens of eco-futurism. Minimalist design meets planetary preservation in every cup.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/products" className="bg-[#B87333] text-white px-10 py-5 rounded-none flex items-center justify-center gap-3 hover:bg-[#A66222] transition-all group">
              Explore Atelier <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/about" className="border border-white/20 text-white px-10 py-5 rounded-none flex items-center justify-center gap-3 hover:bg-white/5 transition-all">
              Our Legacy
            </Link>
          </div>
        </div>
        
        <div className="hidden lg:block absolute right-20 top-1/2 -translate-y-1/2 w-96 h-96 border border-white/10 rounded-full animate-[spin_20s_linear_infinite]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#B87333] rounded-full blur-sm"></div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="group">
            <div className="w-16 h-16 bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:border-[#B87333] transition-colors">
              <Coffee className="w-8 h-8 text-[#B87333]" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Hyper-Precision Roasting</h3>
            <p className="text-white/50 leading-relaxed">
              AI-calibrated roasting profiles that unlock molecular nuances of every single bean origin.
            </p>
          </div>
          <div className="group">
            <div className="w-16 h-16 bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:border-[#B87333] transition-colors">
              <Globe className="w-8 h-8 text-[#B87333]" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Regenerative Sourcing</h3>
            <p className="text-white/50 leading-relaxed">
              100% of our coffee is sourced from farms using planetary-positive agricultural technology.
            </p>
          </div>
          <div className="group">
            <div className="w-16 h-16 bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:border-[#B87333] transition-colors">
              <ShieldCheck className="w-8 h-8 text-[#B87333]" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Lunar Rewards</h3>
            <p className="text-white/50 leading-relaxed">
              A transparent, blockchain-verified loyalty system that directly supports small-holder farmers.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Break */}
      <section className="h-[60vh] relative overflow-hidden">
        <img 
          src="https://picsum.photos/seed/eco/1920/800" 
          alt="Coffee field" 
          className="w-full h-full object-cover grayscale opacity-40"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-[#051A14]/40">
           <div className="text-center">
             <h2 className="text-4xl md:text-6xl font-bold mb-4">Zero Waste. Infinite Taste.</h2>
             <p className="text-white/60 tracking-[0.3em] uppercase text-sm">Crafted for the next century</p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
