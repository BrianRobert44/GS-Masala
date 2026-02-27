import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Eye, Goal } from 'lucide-react';
import SpicesImg from '../../assets/abouthero.png'; // Using existing asset for now

const VisionMission = () => {
    const sections = [
        {
            title: "Values",
            icon: <ShieldCheck className="w-8 h-8 text-spice-red" />,
            content: "At GS Spices, our values form the foundation of everything we do. We are committed to upholding the highest standards of integrity, quality, and authenticity. We take pride in preparing a comprehensive range of products, from pure raw spice ingredients to aromatic masala powders and essential salts, ensuring that every meal is a delightful experience."
        },
        {
            title: "Vision",
            icon: <Eye className="w-8 h-8 text-spice-red" />,
            content: "Our vision is to be recognized as the global leader in the spice industry, renowned for our commitment to quality and innovation. We aim to create a lasting impact by promoting the essence of Indian cuisine through our exceptional range of whole spice ingredients, finely grounded masalas, and premium salts."
        },
        {
            title: "Mission",
            icon: <Goal className="w-8 h-8 text-spice-red" />,
            content: "Our mission lies in our rich heritage, purity, and quality. We specialize in the careful preparation of both raw spice ingredients and artisanal masala powders, including specialized salts. We take pride in maintaining the legacy established by our founders, continuing to uphold traditional methods of production that enhance the authenticity of your dishes."
        }
    ];

    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">

                {/* Visual Side (Left) */}
                <div className="md:col-span-5 relative h-[600px] flex items-center">
                    {/* Background Red Block */}
                    <div className="absolute top-0 left-0 w-full h-[80%] bg-spice-red z-0 rounded-sm shadow-xl" />

                    {/* Image Container (Overlapping) */}
                    <div className="relative z-10 w-[90%] h-[70%] ml-auto mt-[-10%] border-[15px] border-white shadow-2xl overflow-hidden bg-white">
                        <img
                            src={SpicesImg}
                            alt="Artisanal Spices"
                            className="w-full h-full object-cover  transition-all duration-700"
                        />
                    </div>
                </div>

                {/* Content Side (Right) */}
                <div className="md:col-span-7 space-y-12">
                    <div>
                        <h2 className="text-4xl font-serif font-bold text-spice-dark mb-2">About Us</h2>
                        <div className="h-1 w-20 bg-spice-red" />
                    </div>

                    <div className="space-y-10">
                        {sections.map((section, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="group"
                            >
                                <div className="flex items-center gap-4 mb-3">
                                    {section.icon}
                                    <h3 className="text-2xl font-bold text-spice-dark uppercase tracking-wide group-hover:text-spice-red transition-colors">
                                        {section.title}
                                    </h3>
                                </div>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    {section.content}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisionMission;
