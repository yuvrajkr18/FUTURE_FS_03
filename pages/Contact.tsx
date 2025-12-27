
import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call to Firebase/Strapi
    console.log("Form data stored:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <p className="text-[#B87333] uppercase tracking-[0.4em] text-xs mb-4 font-bold">Connect</p>
          <h2 className="text-5xl md:text-7xl font-bold mb-8">Establish <br /><span className="italic text-white/80">Frequency</span></h2>
          <p className="text-white/50 text-lg leading-relaxed mb-12 max-w-md">
            Whether you're a cultivator, a researcher, or a fellow enthusiast, our channels are always open.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/10">
                <MapPin className="w-5 h-5 text-[#B87333]" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold mb-1">Global HQ</h4>
                <p className="text-white/40 text-sm">2401 Utah Ave S, Seattle, WA 98134</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/10">
                <Mail className="w-5 h-5 text-[#B87333]" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold mb-1">Electronic Mail</h4>
                <p className="text-white/40 text-sm">atelier@starbucks-futurism.com</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/10">
                <Phone className="w-5 h-5 text-[#B87333]" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold mb-1">Secure Line</h4>
                <p className="text-white/40 text-sm">+1 (800) STARBUCKS</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass p-8 md:p-12 relative">
          {submitted && (
            <div className="absolute inset-0 z-10 bg-[#0B3D2E] flex flex-col items-center justify-center text-center p-8 transition-opacity">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <Send className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Transmission Received</h3>
              <p className="text-white/70">Your frequency has been registered. Our stewards will connect shortly.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-[#B87333] transition-colors" 
                  placeholder="Identity"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-[#B87333] transition-colors" 
                  placeholder="name@domain.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Inquiry Subject</label>
              <input 
                required
                type="text" 
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-[#B87333] transition-colors" 
                placeholder="Topic"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Message</label>
              <textarea 
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-[#B87333] transition-colors resize-none" 
                placeholder="Your transmission..."
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-[#B87333] text-white py-4 uppercase tracking-[0.3em] text-xs font-bold hover:bg-[#A66222] transition-colors flex items-center justify-center gap-4"
            >
              Initiate Contact <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
