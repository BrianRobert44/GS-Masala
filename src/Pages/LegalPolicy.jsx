import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileText, Scale, RefreshCw } from 'lucide-react'
import certificate from '../assets/certificate/fssai.png'

const LegalPolicy = () => {
    const policies = [
        {
            icon: <ShieldCheck className="w-8 h-8 text-spice-red" />,
            title: "Privacy Policy",
            content: "Your privacy is our priority. At GS Spices, we are committed to protecting your personal data and ensuring transparency in how we collect, use, and safeguard your information. We do not sell your data to third parties and use industry-standard encryption for all transactions."
        },
        {
            icon: <Scale className="w-8 h-8 text-spice-red" />,
            title: "Terms & Conditions",
            content: "By using our website, you agree to our terms of service. Our products are prepared under strict hygienic conditions. Prices and availability are subject to change. Bulk orders are governed by separate commercial agreements."
        },
        {
            icon: <RefreshCw className="w-8 h-8 text-spice-red" />,
            title: "Refund Policy",
            content: "We take pride in our quality. If you receive a damaged or incorrect product, please reach out to us within 48 hours for a replacement or refund. Due to the perishable nature of spices, opened products cannot be returned unless there's a manufacturing defect."
        }
    ];

    return (
        <main className="bg-white min-h-screen pt-32 pb-24">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-24">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-spice-red font-bold uppercase tracking-[0.4em] text-xs mb-4 block"
                    >
                        Quality & Assurance
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-serif font-bold text-spice-dark uppercase mb-8"
                    >
                        Legal <span className="text-spice-accent italic">Policy</span>
                    </motion.h1>
                    <div className="w-24 h-1 bg-spice-red mx-auto rounded-full" />
                </div>

                <motion.section
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="mb-32 bg-spice-dark rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden text-center border-4 border-spice-red/20 shadow-2xl"
                >
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-spice-red/10 border border-spice-red/30 rounded-full mb-8">
                            <ShieldCheck className="w-10 h-10 text-spice-red" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Our Certification</h2>
                        <p className="text-white/60 text-lg mb-12">
                            GS Spices is a fully licensed and certified manufacturing unit. We strictly adhere to the highest standards of food safety and hygiene as per government regulations.
                        </p>

                        <div className="relative aspect-[1.414/1] bg-white rounded-2xl flex items-center justify-center group hover:shadow-spice-red/20 transition-all duration-500 overflow-hidden shadow-2xl border-8 border-spice-dark">
                            <img
                                src={certificate}
                                alt="FSSAI Certificate"
                                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-700"
                            />

                            <div className="absolute inset-0 bg-spice-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        </div>

                        <p className="mt-8 text-spice-accent font-serif italic text-lg">
                            "Committed to purity since 1985"
                        </p>
                    </div>

                    {/* Background Decorative */}
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-spice-red/10 rounded-full blur-[100px] pointer-events-none" />
                    <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-spice-saffron/5 rounded-full blur-[100px] pointer-events-none" />
                </motion.section>

                {/* Policies Grid */}
                <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
                    {policies.map((policy, idx) => (
                        <motion.div
                            key={policy.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="space-y-6 group"
                        >
                            <div className="p-4 bg-spice-cream/10 rounded-2xl w-fit group-hover:bg-spice-red/10 transition-colors duration-500">
                                {policy.icon}
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-spice-dark">{policy.title}</h3>
                            <p className="text-gray-500 leading-relaxed font-light">
                                {policy.content}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Footer Info */}
                <div className="mt-32 pt-12 border-t border-gray-100 text-center">
                    <p className="text-gray-400 text-sm">
                        For any legal inquiries, please contact our legal department at <span className="text-spice-red font-medium">legal@gsspices.com</span>
                    </p>
                </div>
            </div>
        </main>
    );
};

export default LegalPolicy;
