import React from 'react';
import { motion } from 'framer-motion';
import StoryImg from '../assets/vintage/oldkitchen.png';
import FactoryBg1 from '../assets/vintage/spice.png';
import FactoryBg2 from '../assets/vintage/farm.png';
import HandpickedImg from '../assets/process/handpicked.png';
import SundriedImg from '../assets/process/sundried.png';
import StonegroundedImg from '../assets/process/stonegrounded.png';
import PackingImg from '../assets/process/packing.png';

import family from '../assets/chooseus/family.png';
import stone from '../assets/chooseus/stone.png'
import natural from '../assets/abouthero.png'
import purity from '../assets/chooseus/purity.png'

export default function Cooking() {
  return (
    <div className="bg-black text-white font-sans overflow-hidden">

      <section className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-spice-red/20 rounded-2xl blur-3xl group-hover:bg-spice-red/30 transition-all duration-700" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10">
            <img
              src={StoryImg}
              alt="Heritage Kitchen"
              className="w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <span className="text-spice-saffron font-bold tracking-[0.3em] uppercase text-xs flex items-center gap-4">
            <span className="w-12 h-[1px] bg-spice-saffron"></span>
            Our Legacy
          </span>
          <h2 className="text-5xl md:text-6xl font-serif font-bold leading-tight">
            A Family Secret <br /> <span className="text-spice-red italic">Passed Down</span>
          </h2>
          <p className="text-xl text-white/70 leading-relaxed font-light">
            For 25+ years, our family has been blending spices using age-old techniques passed down generations. We don't just sell masalas; we share a part of our heritage, preserving the soul of traditional cooking.
          </p>
          <a href="#" className="group inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest text-sm hover:text-spice-red transition-colors">
            Read Our Story
            <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
          </a>
        </motion.div>
      </section>

      <div
        className="h-[50vh] bg-fixed bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${FactoryBg1})` }}
      >
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="relative z-10 text-white text-6xl md:text-9xl font-serif font-bold uppercase tracking-tighter opacity-80 text-center"
        >
          Purity First
        </motion.h3>
      </div>

      <section className="py-32 bg-spice-dark relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">The Sacred Process</h2>
            <div className="h-1 w-24 bg-spice-red mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Hand-Picked", desc: "Sourcing only the premium Grade-A whole spices from select farms.", img: HandpickedImg },
              { step: "02", title: "Sun-Dried", desc: "Naturally dried under the sun to preserve essential oils and aroma.", img: SundriedImg },
              { step: "03", title: "Stone-Ground", desc: "Crushed in small batches at low temps to prevent heat damage.", img: StonegroundedImg },
              { step: "04", title: "Hygienic Packing", desc: "Double-sealed immediately to lock in freshness for years.", img: PackingImg }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-spice-red/30 transition-all duration-700"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden border-b border-white/5">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                  <span className="absolute top-4 right-4 text-4xl font-serif font-black text-white/10 group-hover:text-spice-red/20 transition-colors duration-500">
                    {item.step}
                  </span>
                </div>

                {/* Content */}
                <div className="p-8 relative">
                  <div className="w-12 h-[2px] bg-spice-red mb-6 group-hover:w-20 transition-all duration-500" />
                  <h4 className="text-xl font-serif font-bold mb-3 text-white group-hover:text-spice-saffron transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                {/* Hover Glow */}
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-spice-red/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div
        className="h-[50vh] bg-fixed bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${FactoryBg2})` }}
      >
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="relative z-10 text-white text-6xl md:text-9xl font-serif font-bold uppercase tracking-tighter opacity-80 text-center"
        >
          Farm Fresh
        </motion.h3>
      </div>

      <section className="py-32 px-6 relative overflow-hidden bg-spice-dark">

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-bold uppercase tracking-[0.2em] text-white/80">Why Choose Us?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {[
              {
                title: "100% Natural",
                desc: "No chemicals, just pure nature.",
                img: natural
              },
              {
                title: "Pure Purity",
                desc: "The vibrant colors are 100% real spices.",
                img: purity
              },
              {
                title: "Stone-Ground",
                desc: "Traditional slow-grind for better taste.",
                img: stone
              },
              {
                title: "Family Recipe",
                desc: "The taste of home-cooked heritage.",
                img: family
              }
            ].map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative h-[400px] overflow-hidden rounded-2xl group cursor-pointer"
              >
                {/* Background Image */}
                <img
                  src={card.img}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500" />
                {/* <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" /> */}

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h4 className="text-4xl font-serif font-bold text-white mb-2 group-hover:text-spice-saffron transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-white/70 text-sm font-light leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {card.desc}
                  </p>
                </div>

                {/* Border Accent */}
                <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-spice-red/50 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}