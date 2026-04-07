import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white pt-20 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h4 className="text-[10px] uppercase tracking-[0.5em] text-pink-500 mb-4 font-bold">Concierge</h4>
        <h1 className="text-4xl md:text-6xl font-serif italic mb-12">Private Consultation</h1>
        
        {submitted ? (
          <div className="py-20 animate-pulse text-gray-500 tracking-widest uppercase text-xs">
            Thank you. Our atelier will contact you shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="border-b border-gray-200 py-2">
              <input 
                required
                type="text" 
                placeholder="FULL NAME" 
                className="w-full bg-transparent text-[11px] tracking-[0.3em] outline-none placeholder-gray-300"
              />
            </div>
            <div className="border-b border-gray-200 py-2">
              <input 
                required
                type="email" 
                placeholder="ELITE EMAIL" 
                className="w-full bg-transparent text-[11px] tracking-[0.3em] outline-none placeholder-gray-300"
              />
            </div>
            <div className="border-b border-gray-200 py-2 text-left">
              <textarea 
                placeholder="SPECIAL REQUESTS (OPTIONAL)" 
                rows="3"
                className="w-full bg-transparent text-[11px] tracking-[0.3em] outline-none placeholder-gray-300 resize-none"
              ></textarea>
            </div>
            
            <button className="w-full bg-black text-white py-5 text-[10px] font-bold tracking-[0.5em] uppercase hover:bg-gray-800 transition shadow-xl">
              Send Request
            </button>
          </form>
        )}

        <div className="mt-20 grid grid-cols-2 gap-8 text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold">
          <div>
            <p className="text-black mb-2">WhatsApp</p>
            <a href="https://wa.me/918630628812" className="hover:text-pink-500">+91 86306 28812</a>
          </div>
          <div>
            <p className="text-black mb-2">Email</p>
            <a href="mailto:luxe@gmail.com" className="hover:text-pink-500">luxe@gmail.com</a>
          </div>
        </div>
      </div>
    </div>
  );
}