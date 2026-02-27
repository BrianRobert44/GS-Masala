import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import chilli from '../../assets/Float/chilli.png';
import cumin from '../../assets/Float/cumin.png';

const ContactInfo = () => {
    const infoItems = [
        {
            icon: <MapPin className="w-6 h-6" />,
            title: "Our Heritage Site",
            content: "123 Spice Route, Guntur Industrial Area, Andhra Pradesh, India",
            link: "#"
        },
        {
            icon: <Phone className="w-6 h-6" />,
            title: "Contact Number",
            content: "+91 98765 43210",
            link: "tel:+919876543210"
        },
        {
            icon: <Mail className="w-6 h-6" />,
            title: "Email Address",
            content: "hello@gsspices.com",
            link: "mailto:hello@gsspices.com"
        }
    ];

    const socials = [
        { icon: <Instagram className="w-6 h-6" />, link: "#", color: "hover:text-[#E4405F]" },
        { icon: <Facebook className="w-6 h-6" />, link: "#", color: "hover:text-[#1877F2]" },
        { icon: <Twitter className="w-6 h-6" />, link: "#", color: "hover:text-[#1DA1F2]" }
    ];

    return (
        <section className="py-32 bg-[#0A0A0A] text-white relative overflow-hidden">
            <motion.img
                src={chilli}
                alt="Floating Chilli"
                animate={{
                    y: [0, -40, 0],
                    rotate: [0, 15, 0],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-20 top-20 w-80 opacity-90 pointer-events-none"
            />
            <motion.img
                src={cumin}
                alt="Floating Cumin"
                animate={{
                    y: [0, 50, 0],
                    rotate: [0, -20, 0],
                    scale: [1, 1.05, 1]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-20 bottom-20 w-96 opacity-80 pointer-events-none"
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-20">
                    {infoItems.map((item, idx) => (
                        <motion.a
                            key={item.title}
                            href={item.link}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.8 }}
                            className="relative group bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] flex flex-col items-center text-center overflow-hidden hover:border-spice-red/50 transition-colors duration-500"
                        >
                            <div className="absolute inset-0 bg-spice-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            <div className="absolute -top-10 -left-10 w-32 h-32 bg-spice-red/20 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            <div className="relative w-20 h-20 rounded-3xl bg-spice-dark border border-white/10 flex items-center justify-center mb-8 group-hover:bg-spice-red group-hover:border-spice-red group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl">
                                {item.icon}
                            </div>

                            <h3 className="relative text-2xl font-serif font-bold mb-4 tracking-tight">{item.title}</h3>
                            <p className="relative text-white/50 leading-relaxed font-light">{item.content}</p>
                        </motion.a>
                    ))}
                </div>

            </div>

            </section>
    );
};

export default ContactInfo;
