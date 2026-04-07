import { useState, useEffect, useTransition } from 'react';
import { useCart } from '../CartContext';
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom'; 

const productsData = [
  
  { 
    id: 1, 
    name: "Midnight Velvet Oudh", 
    price: 18500, 
    oldPrice: 22000,
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800",
    desc: "A rare blend of Cambodian Oudh and Bulgarian Rose."
  },
  { id: 2, name: "24K Gold Rejuvenating Serum", price: 12400, img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800",desc: "A rare blend of Cambodian Oudh and Bulgarian Rose." },

  { id: 3, name: "Silk Infused Foundation", price: 8900, img: "images/hero-banner.jpg", desc: "A rare blend of Cambodian Oudh and Bulgarian Rose." },

  { id: 4, name: "Diamond Dust Highlighter", price: 7500, img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800", desc: "A rare blend of Cambodian Oudh and Bulgarian Rose." },
  { id: 5, name: "Parisian Rose Lip Satin", price: 4200, img: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?q=80&w=800" ,desc: "A rare blend of Cambodian Oudh and Bulgarian Rose." },
  { id: 6, name: "Black Orchid Mascara", price: 5500, img: "images/hero-banner.jpg" ,desc: "A rare blend of Cambodian Oudh and Bulgarian Rose." },
  { id: 7, name: "Royal Jade Facial Roller", price: 11000, img: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800" },
  { id: 8, name: "Hydra-Luxe Night Cream", price: 15800, img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800" },
  { id: 9, name: "Celestial Eye Palette", price: 13200, img: "https://images.unsplash.com/photo-1583241475879-da848e605297?q=80&w=800" },
  { id: 10, name: "Pure Caviar Eye Gel", price: 22000, img: "https://images.unsplash.com/photo-1570172619380-4101bdce4e07?q=80&w=800" },
  { id: 11, name: "Truffle Infused Cleanser", price: 9800, img: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?q=80&w=800" },
  { id: 12, name: "Saffron Glow Mask", price: 14500, img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=800" },
  { id: 13, name: "Moroccan Argan Elixir", price: 19000, img: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=800" },
  { id: 14, name: "Platinum Sun Shield", price: 6800, img: "https://images.unsplash.com/photo-1556229010-aa7e939a26c2?q=80&w=800" },
  { id: 15, name: "Champagne Bath Soak", price: 12900, img: "https://images.unsplash.com/photo-1559599101-f09722fb4948?q=80&w=800" },
  { id: 16, name: "Amber Wood Diffuser", price: 25000, img: "https://images.unsplash.com/photo-1547881338-646ca4312f53?q=80&w=800" }
];

export default function Home() {
  const [items, setItems] = useState(productsData);
  const [toast, setToast] = useState("");
  const { dispatch } = useCart();
  const navigate = useNavigate();

  const addToBag = (product) => {
    dispatch({ type: 'ADD', item: product });
    setToast(`${product.name} added to your bag.`);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* LUXE TOAST */}
     {toast && (
  <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[1000] w-[85%] max-w-[320px] bg-[#1a1a1a] border border-pink-900/40 text-white px-5 py-3 shadow-2xl flex items-center justify-between rounded-none">
    <div className="flex items-center gap-3">
      {/* Antique Square Dot */}
      <div className="w-1.5 h-1.5 bg-pink-600 rotate-45"></div>
      <div className="flex flex-col">
        <span className="text-[8px] tracking-[0.2em] uppercase text-pink-500 font-bold">Added</span>
        <span className="text-[10px] tracking-tight uppercase font-light text-gray-300">In your luxury bag</span>
      </div>
    </div>
    <button 
      onClick={() => navigate('/cart')} 
      className="text-[10px] tracking-widest font-bold border-b border-pink-600 uppercase text-white pb-0.5"
    >
      View
    </button>
  </div>
)}
     

    {/* Hero */}
<div className="relative h-[70vh] overflow-hidden flex items-center justify-center">
  <motion.img 
    initial={{ scale: 1.2 }}
    animate={{ scale: 1 }}
    transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
    /* Bas / se shuru karo, Vite apne aap public folder check karega */
    src="/images/hero-banner.jpg" 
    className="absolute inset-0 w-full h-full object-cover opacity-100"
  />
  <div className="relative z-10 text-center bg-black/20 p-10 backdrop-blur-lg">
    <h1 className="text-5xl md:text-8xl font-serif italic text-white uppercase tracking-tighter">
      Private Reserve
    </h1>
    <p className="text-white text-[10px] tracking-[0.5em] mt-4 font-bold">BY APPOINTMENT ONLY</p>
  </div>
</div>

      <div className="py-12 border-b border-gray-50 flex flex-wrap justify-center gap-10 md:gap-20 opacity-30 
             grayscale">
          <span className="text-sm font-serif italic tracking-widest">VOGUE</span>
          <span className="text-sm font-serif italic tracking-widest">ELLE</span>
          <span className="text-sm font-serif italic tracking-widest">BAZAAR</span>
          <span className="text-sm font-serif italic tracking-widest">GLAMOUR</span>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">


  {items.map(p => (
     <motion.div key={p.id} className="group relative flex flex-col items-center">
         {/* Image Container */}
     <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#f9f9f9]">
      <img 
        src={p.img} 
        alt={p.name}
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0" 
      />
      
      {/* Centered Elegant Button */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/5">
        <button 
          onClick={() => addToBag(p)} 
          className="bg-white text-black px-6 py-3 text-[10px] font-bold tracking-[0.2em] uppercase shadow-2xl hover:bg-black hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500">
          Quick Add
        </button>
      </div>
    </div>

    {/* Product Info */}
    <div className="mt-6 text-center">
      <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-800">{p.name}</h4>
      <p className="text-pink-600 text-[10px] mt-2 font-light tracking-widest italic">INR {p.price}.00</p>
    </div>
  </motion.div>
))}
      </div>
    </div>
  );
}