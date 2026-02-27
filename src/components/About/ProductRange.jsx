import React from 'react';
import { motion } from 'framer-motion';
import SaltImg from '../../assets/products/Salt.png';

const ProductRange = () => {
    const products = [
        {
            title: "Raw Ingredients",
            description: "Hand-picked whole spices sourced directly from the volcanic soils of Guntur. From fiery dried chillies to aromatic cumin seeds, we preserve the purity of nature.",
            image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=1000",
            tag: "Pure & Whole"
        },
        {
            title: "Arisanal Masalas",
            description: "Our signature blends are crafted using age-old family recipes. Slow-ground at low temperatures to ensure the essential oils and vibrant aromas stay locked in.",
            image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=1000",
            tag: "Traditional Blends"
        },
        {
            title: "Premium Salts",
            description: "Specialized salts that elevate the flavor profile of any dish. From crystalline sea salt to mineral-rich Himalayan pink salt, prepared with the same care as our spices.",
            image: SaltImg,
            tag: "Essential Minerals"
        }
    ];

    return (
        <section className="py-24 bg-spice-cream/30 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-spice-red font-bold uppercase tracking-widest text-sm mb-4 block">Our Full Spectrum</span>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-spice-dark">Everything Your <br /><span className="text-spice-accent italic">Kitchen Desires</span></h2>
                    </div>
                    <p className="text-gray-600 text-lg max-w-md leading-relaxed">
                        From the raw earth to the final seasoning, we take pride in managing the entire spectrum of flavor.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {products.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="flex flex-col group"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-8 shadow-2xl">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                                    <span className="inline-block px-4 py-1 bg-spice-red text-white text-xs font-bold uppercase tracking-tighter rounded-full mb-3">
                                        {item.tag}
                                    </span>
                                    <h3 className="text-3xl font-serif font-bold text-white">{item.title}</h3>
                                </div>
                            </div>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductRange;
