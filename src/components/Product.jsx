import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import TurmericImg from "../assets/products/Turmeric.png";
import ChilliImg from "../assets/products/Chillipowder.png";
// import CorianderImg from "../assets/products/Coriander.png";
// import GaramImg from "../assets/products/Garam.png";
// import ChickenImg from "../assets/products/Chicken.png";

import ChilliFloat from "../assets/Float/chilli.png"; 
import CuminFloat from "../assets/Float/cumin.png";
import CinnamonFloat from "../assets/Float/Cinnamon.png";
import ClovesFloat from "../assets/Float/Cloves.png";

const PRODUCTS = [
  {
    id: 1,
    name: "Turmeric Powder",
    tamilName: "மஞ்சள் தூள்",
    description: "The spice known as turmeric may be the most effective nutritional supplement in existence. It contains curcumin, a substance with powerful anti-inflammatory and antioxidant properties.",
    image: TurmericImg,  
    icon: TurmericImg,
  },
  {
    id: 2,
    name: "Chilli Powder",
    tamilName: "மிளகாய் தூள்",
    description: "Sourced from the finest sun-dried Guntur chillies, our powder adds a vibrant red color and a perfect kick of heat to your traditional Tamil curries.",
    image: ChilliImg, 
    icon: ChilliImg,
  },
  {
    id: 3,
    name: "Coriander Powder",
    tamilName: "மல்லித் தூள்",
    description: "Finely ground from aromatic coriander seeds, this essential spice provides the cooling base and earthy depth required for authentic sambar and rasam.",
    image: "https://via.placeholder.com/300x400?text=Coriander",
    icon: "https://via.placeholder.com/50x50?text=Co",
  },
  {
    id: 4,
    name: "Garam Masala",
    tamilName: "கரம் மசாலா",
    description: "A secret blend of 12 hand-picked spices, roasted to perfection to bring a royal aroma and warmth to your signature vegetable and meat dishes.",
    image: "https://via.placeholder.com/300x400?text=Garam",
    icon: "https://via.placeholder.com/50x50?text=G",
  },
  {
    id: 5,
    name: "Chicken Masala",
    tamilName: "சிக்கன் மசாலா",
    description: "Crafted specifically for the South Indian palate, this blend ensures your chicken gravy is rich, spicy, and reminiscent of home-style cooking.",
    image: "https://via.placeholder.com/300x400?text=Chicken",
    icon: "https://via.placeholder.com/50x50?text=Ch",
  },
];

export default function TrendingProducts() {
  const [activeTab, setActiveTab] = useState(PRODUCTS[0]);

  return (
    <section className="py-12 md:py-24 bg-[#F3F4F4] relative overflow-hidden min-h-screen flex items-center">
      
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        <img 
          src={ChilliFloat} 
          className="absolute top-10 -right-10 w-32 md:w-64 opacity-80 md:opacity-80 rotate-12 animate-float hidden sm:block" 
          style={{ animationDuration: '8s' }}
          alt="" 
        />
        <img 
          src={CinnamonFloat} 
          className="absolute top-40 left-10 w-24 md:w-48 opacity-30 md:opacity-80 -rotate-45 animate-float hidden md:block" 
          style={{ animationDuration: '12s', animationDelay: '1s' }}
          alt="" 
        />
        <img 
          src={CuminFloat} 
          className="absolute bottom-20 left-5 w-24 md:w-48 opacity-30 md:opacity-80 animate-float hidden lg:block" 
          style={{ animationDuration: '10s', animationDelay: '2s' }}
          alt="" 
        />
        <img 
          src={ClovesFloat} 
          className="absolute bottom-10 right-20 w-24 opacity-30 md:opacity-80 animate-float hidden sm:block" 
          style={{ animationDuration: '9s' }}
          alt="" 
        />
      </div>

      <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] md:text-[15rem] font-black text-[#061E29]/5 uppercase pointer-events-none z-0 select-none leading-none">
        Products
      </h2>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        <div className="text-center mb-10 md:mb-16">
          <p className="text-[#5F9598] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs mb-2">Our Purest Selection</p>
          <h3 className="text-4xl md:text-6xl font-black text-[#061E29] uppercase tracking-tighter leading-tight">
            Trending <span className="text-[#1D546D]">Products</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          
          <div className="flex justify-center items-center order-1 md:order-none">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#5F9598] blur-[60px] md:blur-[100px] opacity-20 rounded-full" />
              
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeTab.id}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  src={activeTab.image} 
                  alt={activeTab.name}
                  className="w-full max-w-[280px] md:max-w-[400px] h-auto object-contain drop-shadow-[0_25px_25px_rgba(6,30,41,0.3)]"
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-8 md:space-y-10 order-2 md:order-none">
            
            <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
              {PRODUCTS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item)}
                  className={`w-14 h-14 md:w-20 md:h-20 rounded-xl md:rounded-2xl border-2 transition-all duration-300 overflow-hidden bg-white flex items-center justify-center p-1 md:p-2 ${
                    activeTab.id === item.id 
                    ? "border-[#5F9598] scale-110 shadow-lg" 
                    : "border-transparent opacity-40 grayscale hover:grayscale-0 hover:opacity-100"
                  }`}
                  aria-label={`Select ${item.name}`}
                >
                  <img src={item.icon} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>

            <div className="min-h-[180px] md:min-h-[250px] flex flex-col justify-center text-center md:text-left">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeTab.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h4 className="text-3xl md:text-5xl font-black text-[#061E29] uppercase leading-none mb-3">
                    {activeTab.name}
                  </h4>
                  <p className="text-[#5F9598] font-bold text-xl md:text-2xl mb-4 md:mb-6 flex items-center justify-center md:justify-start gap-3">
                    <span className="hidden md:block h-[2px] w-6 md:w-8 bg-[#5F9598]"></span>
                    {activeTab.tamilName}
                  </p>
                  
                  <p className="text-[#1D546D] text-sm md:text-xl leading-relaxed max-w-lg mx-auto md:mx-0 mb-8">
                    {activeTab.description}
                  </p>

                  <button className="inline-flex items-center gap-4 text-[#061E29] font-black uppercase tracking-widest group border-b-2 border-[#061E29] pb-1 w-fit hover:text-[#5F9598] hover:border-[#5F9598] transition-all mx-auto md:mx-0">
                    Showcase Details 
                    <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}