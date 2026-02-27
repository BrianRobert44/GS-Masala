import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactForm = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        category: 'Bulk Inquiry',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formState);
        alert('Thank you for reaching out! We will get back to you soon.');
    };

    const handleChange = (e) => {
        setFormState({
            ...formState,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section className="py-24 bg-white relative">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-spice-cream/20 p-8 md:p-12 rounded-[2rem] shadow-xl border border-spice-cream/30"
                >
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-spice-dark mb-4">
                            Send Us a <span className="text-spice-red italic">Message</span>
                        </h2>
                        <p className="text-gray-500 text-lg">
                            We'd love to hear from you. Fill out the form below and our team will be in touch shortly.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-spice-dark/60 ml-4">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formState.name}
                                    onChange={handleChange}
                                    className="w-full bg-white border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-spice-red transition-all duration-300 outline-none text-spice-dark"
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-spice-dark/60 ml-4">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formState.email}
                                    onChange={handleChange}
                                    className="w-full bg-white border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-spice-red transition-all duration-300 outline-none text-spice-dark"
                                    placeholder="your@email.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-spice-dark/60 ml-4">Subject Category</label>
                            <select
                                name="category"
                                value={formState.category}
                                onChange={handleChange}
                                className="w-full bg-white border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-spice-red transition-all duration-300 outline-none text-spice-dark appearance-none"
                            >
                                <option>Bulk Inquiry</option>
                                <option>Product Feedback</option>
                                <option>General Question</option>
                                <option>Retail Partnership</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-spice-dark/60 ml-4">Your Message</label>
                            <textarea
                                name="message"
                                required
                                rows="6"
                                value={formState.message}
                                onChange={handleChange}
                                className="w-full bg-white border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-spice-red transition-all duration-300 outline-none text-spice-dark resize-none"
                                placeholder="Tell us more about your requirements..."
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-spice-red text-white font-bold uppercase tracking-[0.2em] py-5 rounded-2xl shadow-xl hover:shadow-spice-red/20 transition-all duration-300"
                        >
                            Send Inquiry
                        </motion.button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactForm;
