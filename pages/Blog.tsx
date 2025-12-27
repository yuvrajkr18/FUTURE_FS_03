
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { BlogPost } from '../types';
import { Loader2, ArrowUpRight } from 'lucide-react';

const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await geminiService.fetchBlogPosts();
      setPosts(data);
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-6">
        <Loader2 className="w-12 h-12 text-[#B87333] animate-spin" />
        <p className="text-white/40 uppercase tracking-[0.5em] text-xs">Decrypting Journal...</p>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <p className="text-[#B87333] uppercase tracking-[0.4em] text-xs mb-4 font-bold">The Journal</p>
        <h2 className="text-5xl md:text-7xl font-bold">Lunar <span className="italic text-white/80">Transmissions</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        {posts.map((post) => (
          <article key={post.id} className="group cursor-pointer">
            <div className="aspect-video overflow-hidden mb-8 relative glass">
              <img 
                src={post.imageUrl} 
                alt={post.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute top-6 left-6 px-4 py-1 bg-black/40 backdrop-blur-md border border-white/10 text-[10px] uppercase tracking-widest text-white">
                {post.category}
              </div>
            </div>
            
            <div className="flex items-center gap-4 mb-4 text-[10px] uppercase tracking-widest text-white/40">
              <span>{post.author}</span>
              <span className="w-1 h-1 bg-white/20 rounded-full"></span>
              <span>{post.date}</span>
            </div>
            
            <h3 className="text-3xl font-bold mb-4 group-hover:text-[#B87333] transition-colors flex justify-between items-start">
              {post.title}
              <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            
            <p className="text-white/50 leading-relaxed mb-6 line-clamp-3">
              {post.excerpt}
            </p>
            
            <button className="text-xs uppercase tracking-widest font-bold border-b border-[#B87333] pb-1 hover:text-[#B87333] transition-colors">
              Read Manuscript
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
