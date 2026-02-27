// import React from 'react';
// import { motion } from 'framer-motion';
// import { ChefHat, BookOpen, Warehouse, Waves } from 'lucide-react';

// const SpiceGuide = () => {
//     return (
//         <section className="bg-white overflow-hidden pb-24">
//             {/* Guide Header - Dark Brown Band */}
//             <div className="bg-[#1a0f0a] py-20 text-center relative overflow-hidden">
//                 <motion.div
//                     initial={{ opacity: 0, scale: 0.8 }}
//                     whileInView={{ opacity: 1, scale: 1 }}
//                     className="relative z-10"
//                 >
//                     <h2 className="text-8xl md:text-[12rem] font-serif font-bold text-white/90 tracking-tighter uppercase leading-none mb-4">
//                         SPICES
//                     </h2>
//                     <p className="text-spice-red text-2xl md:text-4xl font-serif italic tracking-widest">
//                         YOUR ONLINE GUIDE
//                     </p>
//                 </motion.div>

//                 {/* Decorative Spice Background */}
//                 <div className="absolute inset-0 opacity-20 pointer-events-none bg-spice-texture" />
//             </div>

//             {/* Section 1: Origins (Green Band) */}
//             <div className="bg-[#606c38] py-24 relative overflow-hidden text-white">
//                 <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
//                     <motion.div
//                         initial={{ opacity: 0, x: -50 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         className="mb-12"
//                     >
//                         <h3 className="text-5xl font-serif font-bold mb-6 italic leading-tight">
//                             Where did it <br /> <span className="text-orange-200">START?</span>
//                         </h3>
//                         <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
//                             Traditional spice routes began centuries ago in the fertile lands of India. From the volcanic soil of Guntur to the spice gardens of Kerala, every ingredient has a story that dates back to ancient civilizations.
//                         </p>
//                     </motion.div>

//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//                         {["Heritage", "Purity", "Aroma", "Heal"].map((text, i) => (
//                             <motion.div
//                                 key={text}
//                                 initial={{ opacity: 0, y: 20 }}
//                                 whileInView={{ opacity: 1, y: 0 }}
//                                 transition={{ delay: i * 0.1 }}
//                                 className="flex flex-col items-center gap-2"
//                             >
//                                 <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center italic text-sm">
//                                     {text[0]}
//                                 </div>
//                                 <span className="text-xs uppercase tracking-widest">{text}</span>
//                             </motion.div>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Floating assets (simulated with icons/shapes for now) */}
//                 <div className="absolute top-1/2 left-10 -translate-y-1/2 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none" />
//                 <div className="absolute bottom-10 right-10 w-64 h-64 bg-black/10 rounded-full blur-3xl pointer-events-none" />
//             </div>

//             {/* Section 2: Expertise (White Image-focused Band) */}
//             <div className="bg-white py-24">
//                 <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
//                     <div>
//                         <div className="flex items-center gap-4 mb-8">
//                             <Warehouse className="w-10 h-10 text-[#606c38]" />
//                             <h3 className="text-4xl font-serif font-bold text-[#283618]">Storage</h3>
//                         </div>
//                         <p className="text-lg text-gray-600 leading-relaxed mb-6">
//                             Keep spices in tightly closed containers in a cool, dark place. Whole spices stay fresh for about a year, while ground spices should be replaced every 6 months for maximum aroma.
//                         </p>

//                         <div className="flex items-center gap-4 mb-8 mt-12">
//                             <ChefHat className="w-10 h-10 text-spice-red" />
//                             <h3 className="text-4xl font-serif font-bold text-[#283618]">Selecting</h3>
//                         </div>
//                         <p className="text-lg text-gray-600 leading-relaxed">
//                             Buy your spices, especially ground ones, in the smallest amounts you can, as they lose flavour over time. Be sure your merchant stores spices in a cool, dark place.
//                         </p>
//                     </div>

//                     <div className="relative group">
//                         <div className="absolute -inset-4 bg-[#606c38]/10 rounded-full blur-2xl group-hover:bg-[#606c38]/20 transition-all duration-700" />
//                         <img
//                             src="https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=1000"
//                             alt="Spice Storage"
//                             className="relative z-10 w-full h-[500px] object-cover rounded-full border-[20px] border-white shadow-2xl"
//                         />
//                     </div>
//                 </div>
//             </div>

//             {/* Section 3: Cooking Tips (Dark Green Band) */}
//             <div className="bg-[#283618] py-24 text-white relative overflow-hidden">
//                 <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
//                     <div className="order-2 md:order-1 relative">
//                         <img
//                             src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=1000"
//                             alt="Preparation"
//                             className="w-full h-[500px] object-cover border-[15px] border-[#606c38]/30 shadow-2xl"
//                         />
//                         <div className="absolute -bottom-10 -right-10 bg-white p-8 shadow-2xl rounded-none hidden lg:block">
//                             <p className="text-spice-dark font-serif text-2xl italic leading-tight uppercase font-bold">
//                                 Toasting <br /> <span className="text-spice-red">The Secret</span>
//                             </p>
//                         </div>
//                     </div>

//                     <div className="order-1 md:order-2 space-y-12">
//                         <div>
//                             <div className="flex items-center gap-4 mb-6">
//                                 <BookOpen className="w-10 h-10 text-orange-200" />
//                                 <h3 className="text-4xl font-serif font-bold italic">Preparing</h3>
//                             </div>
//                             <p className="text-lg text-white/70 leading-relaxed">
//                                 For grinding small quantities, use a mortar and pestle. Or buy a small electric coffee grinder and use it only for spices. Grind just the amount you need for immediate use.
//                             </p>
//                         </div>

//                         <div>
//                             <div className="flex items-center gap-4 mb-6">
//                                 <Waves className="w-10 h-10 text-orange-200" />
//                                 <h3 className="text-4xl font-serif font-bold italic">Toasting</h3>
//                             </div>
//                             <p className="text-lg text-white/70 leading-relaxed">
//                                 To intensify flavour, toast whole spices in a dry fry pan. It is best to toast whole spices before grinding. Take great care not to burn them as it affects the soul of the dish.
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default SpiceGuide;
