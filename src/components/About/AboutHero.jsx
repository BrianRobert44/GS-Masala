import React from 'react';
import { motion } from 'framer-motion';
import aboutheroImg from '../../assets/Hero/abouthero.jpg'

const AboutHero = () => {
    return (
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-spice-cream py-20">
            <div className="absolute inset-0 z-0">
                <img
                    src={aboutheroImg}
                    alt="About Hero Background"
                    className="w-full h-full object-cover opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-spice-cream/20 via-spice-cream/30 to-spice-cream/20" />
            </div>

            <div className="absolute inset-0 opacity-10 pointer-events-none bg-spice-texture z-0" />

            <motion.div
                animate={{
                    rotate: 360,
                    x: [0, 50, 0],
                    y: [0, 30, 0]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-20 -left-20 w-96 h-96 bg-spice-saffron/10 rounded-full blur-[100px]"
            />
            <motion.div
                animate={{
                    rotate: -360,
                    x: [0, -50, 0],
                    y: [0, -30, 0]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-20 -right-20 w-[500px] h-[500px] bg-spice-red/5 rounded-full blur-[120px]"
            />

            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-6"
                >
                    <span className="text-spice-red font-bold tracking-[0.5em] uppercase text-xs md:text-sm inline-flex items-center gap-4">
                        <span className="w-8 h-[1px] bg-spice-red"></span>
                        Our Heritage
                        <span className="w-8 h-[1px] bg-spice-red"></span>
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white mb-8 leading-tight"
                >
                    The Heart of <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-spice-red to-spice-accent italic">
                        True Spice.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-2xl text-spice-dark/100 font-medium max-w-3xl mx-auto leading-relaxed"
                >
                    Since 1985, we've been the custodians of Guntur's fiery legacy. We meticulously prepare everything from raw spice ingredients to traditional masala powders and premium salts.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="mt-16 flex justify-center"
                >
                    <div className="w-[1px] h-32 bg-gradient-to-b from-spice-red to-transparent" />
                </motion.div>
            </div>
        </section>
    );
};

export default AboutHero;
