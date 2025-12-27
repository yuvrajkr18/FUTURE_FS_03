
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { Product } from '../types';
import { ShoppingBag, Loader2 } from 'lucide-react';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await geminiService.fetchProducts();
      setProducts(data);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-6">
        <Loader2 className="w-12 h-12 text-[#B87333] animate-spin" />
        <p className="text-white/40 uppercase tracking-[0.5em] text-xs">Calibrating Atelier...</p>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div>
          <p className="text-[#B87333] uppercase tracking-[0.4em] text-xs mb-4 font-bold">The Atelier</p>
          <h2 className="text-5xl md:text-7xl font-bold">Curated <span className="italic text-white/80">Artifacts</span></h2>
        </div>
        <div className="flex gap-4">
          <button className="text-xs uppercase tracking-widest border border-white/10 px-6 py-2 hover:bg-white hover:text-[#051A14] transition-all">Equipment</button>
          <button className="text-xs uppercase tracking-widest border border-white/10 px-6 py-2 hover:bg-white hover:text-[#051A14] transition-all">Whole Bean</button>
          <button className="text-xs uppercase tracking-widest border border-white/10 px-6 py-2 hover:bg-white hover:text-[#051A14] transition-all">Limited Edition</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <div className="aspect-[3/4] overflow-hidden mb-6 relative">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute top-4 right-4 bg-[#B87333] text-white p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-[10px] uppercase tracking-widest text-white/90">{product.category}</p>
              </div>
            </div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold group-hover:text-[#B87333] transition-colors">{product.name}</h3>
              <span className="text-[#B87333] font-mono">{product.price}</span>
            </div>
            <p className="text-white/40 text-sm line-clamp-2 leading-relaxed mb-4">
              {product.description}
            </p>
            <div className="flex gap-2">
              {product.tags.slice(0, 2).map(tag => (
                <span key={tag} className="text-[10px] uppercase tracking-tighter border border-white/10 px-2 py-1 text-white/60">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
