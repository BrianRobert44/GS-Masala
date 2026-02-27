import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import chilli from '../assets/chilli.png'
import powder from '../assets/powder.png'

const TransformationCanvas = () => {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    const backgroundColor = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        ["#220000", "#550000", "#000000"]
    )

    const rawOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7], [1, 1, 0])
    const rawScale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1.5]) 
    const rawY = useTransform(scrollYProgress, [0, 0.5], [0, -100])

    const rawTextOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.5], [0, 1, 0])

    const powderOpacity = useTransform(scrollYProgress, [0.5, 0.6, 0.9, 1], [0, 1, 1, 0])
    const powderScale = useTransform(scrollYProgress, [0.5, 1], [0.5, 1.2])

    const text3Scale = useTransform(scrollYProgress, [0.6, 0.9], [0.8, 1.1])
    const text3Opacity = useTransform(scrollYProgress, [0.55, 0.7, 0.9, 1], [0, 1, 1, 0])


    return (
        <motion.div
            ref={containerRef}
            className="h-[300vh] relative"
            style={{ backgroundColor }}
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay pointer-events-none" />

                <motion.div style={{ opacity: rawOpacity, scale: rawScale, y: rawY }} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                    <img
                        src={chilli}
                        alt="Raw Chillies"
                        className="w-[80%] md:w-[50%] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                    />
                </motion.div>
                <motion.div style={{ opacity: rawTextOpacity }} className="absolute z-20 text-center">
                    <h2 className="text-6xl md:text-9xl font-serif font-bold text-white tracking-tighter">
                        IT BEGINS <br /> WITH FIRE
                    </h2>
                </motion.div>

                <motion.div style={{ opacity: powderOpacity, scale: powderScale }} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                    <img
                        src={powder}
                        alt="Spice Powder"
                        className="w-full h-full object-contain mix-blend-screen scale-110"
                    />
                </motion.div>
                <motion.div style={{ opacity: text3Opacity, scale: text3Scale }} className="absolute z-20 text-center">
                    <h2 className="text-5xl md:text-8xl font-black text-white/90 drop-shadow-xl uppercase tracking-widest">
                        PURE. <br /> POWDER POTENT.
                    </h2>
                </motion.div>

            </div>
        </motion.div>
    )
}

export default TransformationCanvas
