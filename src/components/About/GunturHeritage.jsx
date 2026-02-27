import React from 'react';
import { motion } from 'framer-motion';
import HeritageImg from '../../assets/vintage/farm.png'; // Using existing farm asset

const GunturHeritage = () => {
    return (
        <section className="py-24 bg-spice-dark text-white relative overflow-hidden">
            {/* Texture overlay for depth */}
            <div className="absolute inset-0 opacity-10 bg-spice-texture pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div className="inline-block px-4 py-1 border border-spice-saffron/30 rounded-full">
                            <span className="text-spice-saffron text-sm font-bold uppercase tracking-widest">Guntur Origins</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
                            The Soil, <br />
                            <span className="text-spice-saffron">The Sun, The Soul.</span>
                        </h2>

                        <p className="text-xl text-white/70 leading-relaxed font-light">
                            Guntur is world-renowned for its chillies, but for us, it's home. The unique combination of volcanic soil and intense sun creates a flavor profile that cannot be replicated elsewhere.
                        </p>

                        <div className="grid grid-cols-2 gap-8 pt-4">
                            <div>
                                <h4 className="text-3xl font-bold text-spice-red">100%</h4>
                                <p className="text-sm text-white/50 uppercase tracking-tighter">Direct From Guntur Farms</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-spice-red">Premium</h4>
                                <p className="text-sm text-white/50 uppercase tracking-tighter">Grade-A Export Quality</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        {/* Decorative Background Frame */}
                        <div className="absolute -inset-4 border-2 border-spice-saffron/20 translate-x-4 translate-y-4 rounded-xl" />

                        <div className="relative overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                            <img
                                src={HeritageImg}
                                alt="Guntur Farm"
                                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-spice-dark/80 via-transparent to-transparent" />
                        </div>

                        {/* Floating Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -bottom-10 -left-10 bg-spice-red p-8 rounded-none shadow-2xl hidden lg:block"
                        >
                            <p className="text-white font-serif text-2xl italic">"The True <br /> Taste of Fire"</p>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default GunturHeritage;
