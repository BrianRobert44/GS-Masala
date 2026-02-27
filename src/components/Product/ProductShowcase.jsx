import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import sambar from '../../assets/Masala/sambar.png'
import chicken from '../../assets/Masala/chicken.png'
import turmeric from '../../assets/Masala/turmeric.png'
import chilli from '../../assets/Masala/chilli.png'
import garam from '../../assets/Masala/garam.png'
import briyani from '../../assets/Masala/briyani.png'
import fish from '../../assets/Masala/fish.png'
import mutton from '../../assets/Masala/mutton.png'
import rasam from '../../assets/Masala/rasam.png'
import coriander from '../../assets/Masala/corriander.png'
// import cinnamon from '../../assets/Masala/cinnamon.png'
// import cloves from '../../assets/Masala/cloves.png'
// import cardamom from '../../assets/Masala/cardamom.png'
// import star from '../../assets/Masala/star.png'
// import cumin from '../../assets/Masala/cumin.png'
// import pepper from '../../assets/Masala/pepper.png'
// import fenugreek from '../../assets/Masala/fenugreek.png'
// import fennel from '../../assets/Masala/fennel.png'
// import ginger from '../../assets/Masala/ginger.png'
// import poppy from '../../assets/Masala/poppy.png'
// import sea from '../../assets/Masala/sea.png'

const CATEGORIES = ["All", "Masala Powders", "Spice Ingredients", "Salts"];

const PRODUCTS = [
    
    { id: 'm1', name: "Sambar Powder", tamilName: "சாம்பார் தூள்", category: "Masala Powders", image: sambar , description: "A perfect blend of lentils and spices for the authentic South Indian sambar experience." },
    { id: 'm2', name: "Chicken Masala", tamilName: "சிக்கன் மசாலா", category: "Masala Powders", image: chicken, description: "Rich and aromatic blend specifically crafted for legendary South Indian chicken gravies." },
    { id: 'm3', name: "Turmeric Powder", tamilName: "மஞ்சள் தூள்", category: "Masala Powders", image: turmeric , description: "Golden, pure turmeric sourced from the finest roots, rich in curcumin." },
    { id: 'm4', name: "Chilli Powder", tamilName: "மிளகாய் தூள்", category: "Masala Powders", image:chilli , description: "High-heat Guntur chilli powder that brings the perfect fire to your dishes." },
    { id: 'm5', name: "Garam Masala", tamilName: "கரம் மசாலா", category: "Masala Powders", image: garam , description: "Warm, soul-lifting blend of cardamom, cinnamon, and cloves." },
    { id: 'm6', name: "Biryani Masala", tamilName: "பிரியாணி மசாலா", category: "Masala Powders", image: briyani, description: "A royal blend of spices for the ultimate fragrant Biryani." },
    { id: 'm7', name: "Fish Curry Masala", tamilName: "மீன் குழம்பு மசாலா", category: "Masala Powders", image: fish, description: "Tangy and spicy blend perfect for authentic coastal style fish curries." },
    { id: 'm8', name: "Mutton Masala", tamilName: "மட்டன் மசாலா", category: "Masala Powders", image: mutton , description: "Robust spices for slow-cooked mutton, ensuring deep flavor penetration." },
    { id: 'm9', name: "Rasam Powder", tamilName: "ரசம் தூள்", category: "Masala Powders", image: rasam, description: "Peppery and tangy blend for traditional digestive rasam." },
    { id: 'm10', name: "Coriander Powder", tamilName: "மல்லித் தூள்", category: "Masala Powders", image: coriander, description: "Finely ground from aromatic dried seeds, adds body to every gravy." },

    { id: 's1', name: "Cinnamon Sticks", tamilName: "பட்டை", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800", description: "Sweet and woody aromatic bark, essential for both sweet and savory recipes." },
    { id: 's2', name: "Cloves", tamilName: "கிராம்பு", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1622320498774-7227d86f78a2?auto=format&fit=crop&q=80&w=800", description: "Intensely aromatic dried flower buds that bring depth and warmth to dishes." },
    { id: 's3', name: "Green Cardamom", tamilName: "ஏலக்காய்", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1599148400620-8e1ff0bf28d8?auto=format&fit=crop&q=80&w=800", description: "The queen of spices, known for its sweet, eucalyptus-like aroma." },
    { id: 's4', name: "Star Anise", tamilName: "அன்னாசி பூ", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1615485500704-819909906791?auto=format&fit=crop&q=80&w=800", description: "Licorice-flavored star-shaped spice, key to aromatic biryanis and stews." },
    { id: 's5', name: "Cumin Seeds", tamilName: "சீரகம்", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1615485291410-ded85698b64e?auto=format&fit=crop&q=80&w=800", description: "Earthy, nutty seeds that form the base of many classical Indian masalas." },
    { id: 's6', name: "Black Peppercorns", tamilName: "மிளகு", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800", description: "The king of spices, sourced from the Malabar coast for maximum pungency." },
    { id: 's7', name: "Fenugreek", tamilName: "வெந்தயம்", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=800", description: "Bittersweet seeds that provide characteristic flavor to pickles and curries." },
    { id: 's8', name: "Fennel Seeds", tamilName: "சோம்பு", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800", description: "Sweet, licorice-scented seeds often used as a mouth freshener and in spice blends." },
    { id: 's9', name: "Dry Ginger", tamilName: "சுக்கு", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800", description: "Dried and processed ginger root with a sharp, spicy, and woody aroma." },
    { id: 's10', name: "Poppy Seeds", tamilName: "கசகசா", category: "Spice Ingredients", image: "https://images.unsplash.com/photo-1551460417-ee1843027717?auto=format&fit=crop&q=80&w=800", description: "Tiny seeds that add a nutty flavor and creamy texture to rich gravies." },

    { id: 'sl1', name: "Sea Salt", tamilName: "கல் உப்பு", category: "Salts", image: "https://images.unsplash.com/photo-1604147706480-1a134a413d96?auto=format&fit=crop&q=80&w=800", description: "Pure, sun-evaporated sea salt that enhances the natural sweetness of ingredients." },
    { id: 'sl2', name: "Himalayan Pink Salt", tamilName: "இந்துப்பு", category: "Salts", image: "https://images.unsplash.com/photo-1512429234300-1c1c4ad1b782?auto=format&fit=crop&q=80&w=800", description: "Mineral-rich pink salt sourced from the ancient Himalayan foothills." },
    { id: 'sl3', name: "Black Salt", tamilName: "கருப்பு உப்பு", category: "Salts", image: "https://images.unsplash.com/photo-1510627489930-0c1b0ba8fac7?auto=format&fit=crop&q=80&w=800", description: "Kala Namak - has a distinctive volcanic sulfurous aroma used in chaats." },
];

const ITEMS_PER_PAGE = 16; // 4 rows x 4 columns

const ProductShowcase = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    const filteredProducts = activeCategory === "All"
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeCategory);

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    // Reset pagination when category changes
    useEffect(() => {
        setCurrentPage(1);
    }, [activeCategory]);

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-spice-red font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
                    >
                        Our Extensive Catalog
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif font-bold text-spice-dark mb-8"
                    >
                        Explore the <span className="text-spice-accent italic">World of Flavour</span>
                    </motion.h2>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap justify-center gap-4 mt-8">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 border-2 ${activeCategory === cat
                                        ? "bg-spice-red border-spice-red text-white shadow-lg"
                                        : "border-gray-200 text-gray-400 hover:border-spice-red/30 hover:text-spice-red"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 min-h-[800px]"
                >
                    <AnimatePresence mode='popLayout'>
                        {paginatedProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                className="group bg-[#F8F9FA] rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full"
                            >
                                <div className="relative aspect-[4/5] overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/60 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                        <p className="text-white text-xs font-bold uppercase tracking-widest bg-spice-red/80 inline-block px-3 py-1 rounded-full mb-2">
                                            {product.category}
                                        </p>
                                    </div>
                                </div>

                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="mb-4">
                                        <h3 className="text-xl font-bold text-spice-dark uppercase tracking-tight leading-tight">{product.name}</h3>
                                        <p className="text-spice-red font-medium text-sm">{product.tamilName}</p>
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                                        {product.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Numeric Pagination */}
                {totalPages > 1 && (
                    <div className="mt-20 flex justify-center items-center gap-4">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            className={`p-3 rounded-full border-2 transition-all duration-300 ${currentPage === 1
                                    ? "border-gray-100 text-gray-200 cursor-not-allowed"
                                    : "border-gray-200 text-spice-dark hover:border-spice-red hover:text-spice-red"
                                }`}
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        <div className="flex gap-2">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`w-12 h-12 rounded-full font-bold text-sm transition-all duration-300 ${currentPage === i + 1
                                            ? "bg-spice-dark text-white shadow-xl scale-110"
                                            : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            className={`p-3 rounded-full border-2 transition-all duration-300 ${currentPage === totalPages
                                    ? "border-gray-100 text-gray-200 cursor-not-allowed"
                                    : "border-gray-200 text-spice-dark hover:border-spice-red hover:text-spice-red"
                                }`}
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                )}

                {/* Info Text */}
                <div className="mt-20 text-center">
                    <p className="text-gray-400 italic text-sm">
                        * All images shown are for display purposes only. We specialize in bulk manufacturing and artisanal preparation of GS Spices.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
