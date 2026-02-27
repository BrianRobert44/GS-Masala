import React from 'react';
import { motion } from 'framer-motion';

const ContactHero = () => {
    return (
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-spice-dark">
            {/* Background with texture and overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=1600"
                    alt="Spice Background"
                    className="w-full h-full object-cover opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-spice-dark/70 via-spice-dark/10 to-spice-dark/90" />
            </div>

            <div className="relative z-10 text-center px-6">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-spice-saffron font-bold uppercase tracking-[0.4em] text-xs md:text-sm block mb-4"
                >
                    Get in Touch
                </motion.span>
                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-8xl font-serif font-bold text-spice-red mb-6 uppercase tracking-tighter"
                >
                    Connect With <span className="text-white">The Source.</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed"
                >
                    Whether you're looking for bulk spice supplies or have a question about our artisanal process, we're here to help. Reach out to the GS Spices team.
                </motion.p>
            </div>

            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-spice-texture" />
        </section>
    );
};

export default ContactHero;
