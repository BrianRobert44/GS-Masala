import React from 'react';
import { motion } from 'framer-motion';
import HeroImg from '../../assets/Hero/producthero.jpeg';

const ProductHero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
            <div className="absolute inset-0 z-0">
                <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    src={HeroImg}
                    alt="Our Finest Spices"
                    className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70" />
            </div>

            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-6"
                >
                    <span className="text-spice-saffron font-bold tracking-[0.4em] uppercase text-xs md:text-sm inline-flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-spice-saffron"></span>
                        Premium Collection
                        <span className="w-12 h-[1px] bg-spice-saffron"></span>
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-6xl md:text-9xl font-serif font-bold text-white mb-8 tracking-tighter leading-none"
                >
                    PURE. <span className="text-spice-red">POTENT.</span> <br />
                    PERFECTION.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-2xl text-white/70 font-light max-w-3xl mx-auto leading-relaxed mb-12"
                >
                    Explore our curated selection of artisanal spices, handcrafted masalas, and pristine salts. Each product is a testament to our 20-year commitment to quality.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="flex flex-col items-center"
                >
                    <div className="w-px h-24 bg-gradient-to-b from-spice-saffron to-transparent animate-pulse" />
                    <span className="text-[10px] text-white/40 uppercase tracking-widest mt-4 block">
                        Scroll to Discover
                    </span>
                </motion.div>
            </div>

            {/* Subtle Overlay Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-spice-texture" />
        </section>
    );
};

export default ProductHero;
