
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const sustainabilityData = [
  { name: 'Water Saved', value: 85, fill: '#0B3D2E' },
  { name: 'Emissions ↓', value: 92, fill: '#1B5E20' },
  { name: 'Zero Plastic', value: 100, fill: '#B87333' },
  { name: 'Soil Health', value: 78, fill: '#E0F2F1' },
];

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20">
      <section className="px-6 max-w-5xl mx-auto mb-32">
        <p className="text-[#B87333] uppercase tracking-[0.4em] text-xs mb-6 font-bold text-center">Our Heritage</p>
        <h2 className="text-5xl md:text-7xl font-bold text-center mb-12">From Siren <br />to <span className="italic text-white/80">Stellar</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 text-white/60 leading-relaxed text-lg">
            <p>
              Founded in 1971 on the cobblestones of Seattle, Starbucks began with a simple mission: to share the joy of premium coffee. Today, we enter a new epoch. 
            </p>
            <p className="text-white italic border-l-4 border-[#B87333] pl-6 py-2">
              "We don't just serve coffee; we serve as stewards of the botanical realm."
            </p>
            <p>
              The Reimagined Starbucks is built on <strong>Eco-Futurism</strong>. We leverage advanced satellite monitoring to protect farm yields, AI to refine flavor extraction, and 100% compostable mycelium packaging. 
            </p>
          </div>
          <div className="aspect-square relative overflow-hidden glass p-8">
            <img src="https://picsum.photos/seed/vintage/800/800?grayscale" alt="Heritage" className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 border-[20px] border-transparent border-t-white/5 border-r-white/5"></div>
          </div>
        </div>
      </section>

      <section className="bg-white/5 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h3 className="text-3xl font-bold mb-8">Planetary Metrics</h3>
              <p className="text-white/50 mb-12">
                Our commitment is verifiable. Every drop of coffee, every roasting cycle, and every logistics route is tracked on our open-source sustainability ledger.
              </p>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sustainabilityData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" stroke="#ffffff60" fontSize={12} width={100} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0B3D2E', border: 'none', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {sustainabilityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
               <div className="glass p-8 flex flex-col justify-end h-64 hover:border-[#B87333] transition-colors">
                  <span className="text-4xl font-bold mb-2">98%</span>
                  <span className="text-xs uppercase tracking-widest text-[#B87333]">Ethical Sourcing</span>
               </div>
               <div className="glass p-8 flex flex-col justify-end h-64 hover:border-[#B87333] transition-colors">
                  <span className="text-4xl font-bold mb-2">0%</span>
                  <span className="text-xs uppercase tracking-widest text-[#B87333]">Single Use Plastics</span>
               </div>
               <div className="glass p-8 flex flex-col justify-end h-64 hover:border-[#B87333] transition-colors">
                  <span className="text-4xl font-bold mb-2">12M</span>
                  <span className="text-xs uppercase tracking-widest text-[#B87333]">Trees Planted</span>
               </div>
               <div className="glass p-8 flex flex-col justify-end h-64 hover:border-[#B87333] transition-colors">
                  <span className="text-4xl font-bold mb-2">24/7</span>
                  <span className="text-xs uppercase tracking-widest text-[#B87333]">Real-time Traceability</span>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
