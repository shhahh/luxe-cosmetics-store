import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { useCart } from "./CartContext";
import ScrollToTop from "./ScrollToTop";

<a 
  href="https://wa.me/918630628812" 
  target="_blank"
  className="fixed bottom-8 right-8 z-[100] bg-white border border-gray-100 p-4 rounded-full shadow-xl hover:scale-110 transition-transform group"
>
  <div className="flex items-center gap-2">
    <span className="text-[9px] font-bold tracking-widest uppercase hidden group-hover:block animate-in fade-in slide-in-from-right">Consult Concierge</span>
    <span className="text-lg">💬</span>
  </div>
</a>


const Footer = () => (
  <footer className="bg-black text-white py-16 px-10 border-t border-gray-900 mt-20">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
      <div>
        <h2 className="text-2xl font-serif text-pink-500 mb-6 italic">LUXE.</h2>
        <p className="text-gray-500 text-[10px] tracking-[0.3em] uppercase">Private Atelier • Global Standards</p>
      </div>
      <div className="text-[10px] tracking-[0.2em] font-bold text-gray-400">
        <h4 className="mb-6 text-white uppercase tracking-[0.4em]">Corporate HQ</h4>
        <p className="leading-loose">Plot 24, Sector 18, <br/> Noida, UP - 201301</p>
      </div>
      <div className="text-[10px] tracking-[0.2em] font-bold text-gray-400">
        <h4 className="mb-6 text-white uppercase tracking-[0.4em]">Concierge</h4>
        <p className="mb-2">Email: <a href="mailto:luxe@gmail.com" className="text-pink-500">luxe@gmail.com</a></p>
        <p>WhatsApp: <a href="https://wa.me/918630628812" target="_blank" className="text-green-500">+91 86306 28812</a></p>
      </div>
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white mb-6">Social</h4>
        <div className="flex justify-center md:justify-start space-x-6 text-xs grayscale opacity-50">
          <span>Instagram</span><span>Vogue</span><span>Atelier</span>
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  const { cart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <Router>
      
      <div 
            className="hidden md:block fixed w-4 h-4 bg-pink-500 rounded-full pointer-events-none z-[999] mix-blend-difference transition-transform duration-100 ease-out"
            style={{ left: cursorPos.x, top: cursorPos.y, transform: 'translate(-50%, -50%)' }}> 
     </div>
      
      <div className="min-h-screen bg-white">
        <ScrollToTop />
        <nav className="sticky top-0 z-[200] bg-white/90 backdrop-blur-lg border-b border-gray-50 px-6 md:px-12 py-5 flex justify-between items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-black text-[10px] font-bold uppercase tracking-widest">Menu</button>

          <div className="hidden md:flex space-x-12 text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400">
            <Link to="/" className="hover:text-black transition">Boutique</Link>
            <Link to="/about" className="hover:text-black transition">Atelier</Link>
            <Link to="/contact" className="hover:text-black transition">Contact</Link> {/* Desktop Link Fixed */}
          </div>
          
          <Link to="/" className="text-2xl md:text-3xl font-serif tracking-tighter text-black italic">L<span className="text-pink-500">U</span>XE</Link>
          
          <div className="flex items-center">
            <Link to="/cart" className="relative text-[10px] uppercase tracking-[0.4em] font-bold">
               Bag <span className="ml-2 bg-black text-white px-2 py-0.5 rounded-full">{cart.length}</span>
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        {isOpen && (
          <div className="fixed inset-0 z-[300] bg-white flex flex-col items-center justify-center space-y-10 animate-in fade-in duration-300">
            <Link onClick={()=>setIsOpen(false)} to="/" className="text-4xl font-serif italic">Home</Link>
            <Link onClick={()=>setIsOpen(false)} to="/about" className="text-4xl font-serif italic">Atelier</Link>
            <Link onClick={()=>setIsOpen(false)} to="/contact" className="text-4xl font-serif italic">Contact</Link>
            <button onClick={()=>setIsOpen(false)} className="mt-10 text-[10px] border-b border-black font-bold tracking-widest">CLOSE</button>
          </div>
        )}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
export default App;