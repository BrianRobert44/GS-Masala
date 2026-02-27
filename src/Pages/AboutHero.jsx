import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../assets/abouthero.png'

const AboutHero = () => {
    return (
        <section className="min-h-screen relative flex  justify-end overflow-hidden bg-black">
            <div className="absolute inset-0 z-0">
                <img
                    src={Hero}
                    alt="About Hero Background"
                    className="absolute inset-0 w-full h-full object-contain "
                />
                
                <motion.div
                    animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.2, 0.3, 0.2]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_200%)]" />
            </div>

            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8"
                >
                    <span className="text-spice-saffron font-bold tracking-[0.4em] uppercase text-xs md:text-sm flex items-center justify-center gap-4">
                        <span className="w-12 h-[1px] bg-spice-saffron"></span>
                        About Us
                        <span className="w-12 h-[1px] bg-spice-saffron"></span>
                    </span>
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-5xl md:text-8xl lg:text-9xl font-serif font-bold mb-8 tracking-tight leading-none"
                >
                    Born From Fire. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-spice-red via-spice-saffron to-spice-red italic">
                        Crafted With Purpose.
                    </span>
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-2xl text-white/70 mb-12 leading-relaxed font-light max-w-3xl mx-auto"
                >
                    A journey that begins in the volcanic soils of Guntur and ends in your kitchen.
                    We preserve the fire, the flavor, and the soul of traditional Indian spices.
                </motion.p>

                {/* CTA Button */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group px-10 py-4 border-2 border-spice-red text-spice-red uppercase tracking-[0.3em] text-sm font-bold hover:bg-spice-red hover:text-white transition-all duration-300 relative overflow-hidden"
                >
                    <span className="relative z-10">Discover Our Journey</span>
                    <div className="absolute inset-0 bg-spice-red transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </motion.button>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="mt-20"
                >
                    <div className="w-px h-24 bg-gradient-to-b from-spice-saffron to-transparent mx-auto animate-pulse" />
                    <span className="text-[10px] text-white/40 uppercase tracking-widest mt-4 block">
                        Scroll to Explore
                    </span>
                </motion.div>
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 pointer-events-none z-0">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-spice-saffron/30 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>
        </section>
    );
}

export default AboutHero;
