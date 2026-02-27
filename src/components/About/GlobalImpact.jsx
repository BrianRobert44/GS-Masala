import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users, UtensilsCrossed, Award } from 'lucide-react';

const GlobalImpact = () => {
    const stats = [
        { icon: <Globe className="w-8 h-8" />, title: "20+ Countries", desc: "Spreading Guntur's heat across 4 continents." },
        { icon: <Users className="w-8 h-8" />, title: "500+ Farmers", desc: "Supporting local agricultural communities." },
        { icon: <UtensilsCrossed className="w-8 h-8" />, title: "1M+ Kitchens", desc: "The secret ingredient in daily meals." },
        { icon: <Award className="w-8 h-8" />, title: "ISO Certified", desc: "Global standards for purity & hygiene." }
    ];

    return (
        <section className="py-24 bg-[#F8F9FA] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-spice-red font-bold uppercase tracking-widest text-sm">Global Footprint</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-spice-dark mt-2">Making a World of Difference</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-spice-red/20 transition-all duration-500 group text-center"
                        >
                            <div className="w-16 h-16 bg-spice-red/5 rounded-full flex items-center justify-center mx-auto mb-6 text-spice-red group-hover:bg-spice-red group-hover:text-white transition-colors duration-500">
                                {stat.icon}
                            </div>
                            <h4 className="text-xl font-bold text-spice-dark mb-3 uppercase tracking-tight">{stat.title}</h4>
                            <p className="text-gray-500 text-sm leading-relaxed">{stat.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 p-12 bg-spice-red rounded-3xl relative overflow-hidden group">
                    <div className="absolute inset-0 opacity-10 bg-spice-texture pointer-events-none" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-white">
                        <div className="max-w-xl">
                            <h3 className="text-3xl font-serif font-bold mb-4">Start Your Flavor Journey Today</h3>
                            <p className="text-white/80 text-lg">Experience the unadulterated purity of Guntur's finest spices. From our farms directly to your table.</p>
                        </div>
                        <button className="px-10 py-4 bg-white text-spice-red font-bold uppercase tracking-widest hover:bg-spice-cream transition-colors rounded-none shadow-lg">
                            Explore Products
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GlobalImpact;
