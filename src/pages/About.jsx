import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="bg-white min-h-screen pt-12 md:pt-20">
       <div className="max-w-5xl mx-auto px-6 text-center">
        <h4 className="text-xs uppercase tracking-[0.6em] text-gray-400 mb-6">The Heritage</h4>
        <h1 className="text-4xl md:text-7xl font-serif italic mb-8 md:mb-16">Crafting Radiance</h1>
        
        <div className="relative w-full overflow-hidden mb-12 md:mb-20 px-4 md:px-0">
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} 
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
            viewport={{ once: true }}
            className="relative group h-[350px] md:h-[650px]"
          >
            <motion.img 
              initial={{ scale: 1.3 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 2.5 }}
              src="images/about-banner.jpg" 
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 shadow-2xl" 
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute bottom-10 left-10 text-white"
            >
              <p className="text-[10px] tracking-[0.6em] uppercase mb-2 font-bold opacity-80">Established 1984</p>
              <h2 className="text-3xl md:text-5xl font-serif italic">The Atelier Milan</h2>
            </motion.div>

          </motion.div>
      </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 text-left mb-20 px-2">
          <div>
            <h3 className="text-2xl font-serif mb-4 text-pink-600">Pure Artisanal Craft</h3>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed font-light">
              Founded in 1984, Luxe Cosmetics has been the silent secret behind the world's most photographed faces. Every bottle is hand-poured in our Milanese atelier, ensuring that every drop contains the essence of perfection.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-serif mb-4 text-pink-600">Sustainable Luxury</h3>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed font-light">
              We don't just create beauty; we preserve it. Using rare ingredients sourced ethically from the Swiss Alps to the Moroccan deserts, our products are as kind to the earth as they are to your skin.
            </p>
          </div>
        </div>

        <div className="bg-black text-white p-20 mb-20 rounded-sm">
          <h2 className="text-4xl font-serif italic mb-6 text-pink-500">The VIP Concierge</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto tracking-wide">
            Our celebrity clients enjoy 24/7 skincare consultation and private atelier access. Beauty isn't just a product; it's a lifestyle.
          </p>
          <button className="border border-pink-500 text-pink-500 px-10 py-3 uppercase text-xs tracking-widest hover:bg-pink-500 hover:text-white transition-all">Request Appointment</button>
        </div>
      </div>
    </div>
  );
}