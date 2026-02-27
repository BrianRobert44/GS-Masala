import { motion } from 'framer-motion'
import Heroimg from '../assets/Hero/Heroimage.jpg'

const Hero = () => {
    return (
        <section id="home" className="h-screen relative flex items-center justify-center overflow-hidden bg-black">
            <div className="absolute inset-0 z-0">
                <img
                    src={Heroimg}
                    alt="Cinematic Spices"
                    className="w-full h-full object-cover opacity-90 "
                />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/50" />

            </div>

            <div className="relative z-10 text-center mt-10 px-4 max-w-5xl mx-auto">


                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-6xl md:text-9xl font-serif font-bold text-white mb-8 tracking-tight leading-none drop-shadow-2xl"
                >
                    FRESH SPICES <br />FOR  <br/> <span className="text-spice-red">BETTER TASTE</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="text-white/90 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto"
                >
                    A journey from the fiery roots of Guntur to the finest powder in your kitchen.
                </motion.p>


                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-spice-saffron tracking-[0.3em] uppercase mb-6 text-sm font-medium"
                >
                    Est. 1985 • The Original Blend
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="mt-12"
                >
                    <div className="w-px h-24 bg-gradient-to-b from-spice-saffron to-transparent mx-auto animate-pulse" />
                    <span className="text-[10px] text-white/40 uppercase tracking-widest mt-4 block">Scroll to Explore</span>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
