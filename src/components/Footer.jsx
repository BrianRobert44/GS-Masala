import { motion } from 'framer-motion'
import { Instagram, Twitter, Facebook, Linkedin } from 'lucide-react'
import { Link } from 'react-router-dom'

const FooterItems = {
    links: [
        { name: 'Our Story', href: '#' },
        { name: 'Recipes', href: '#' },
        { name: 'Wholesale', href: '#' },
    ],
    support: [
        { name: 'FAQ', href: '#' },
        { name: 'Contact Us', href: '#' },
        { name: 'Privacy Policy', href: '#' },
    ],
    social: [
        { name: 'Instagram', icon: Instagram, href: '#' },
        { name: 'Twitter', icon: Twitter, href: '#' },
        { name: 'Facebook', icon: Facebook, href: '#' },
        { name: 'LinkedIn', icon: Linkedin, href: '#' },
    ]
}

const Footer = () => {
    return (
        <footer className="bg-black/90 py-8 border-t border-white/5 font-sans">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col items-center md:items-start gap-1">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-spice-red to-spice-saffron" />
                            <span className="text-lg font-serif font-bold text-white tracking-wider uppercase">Masal Spice</span>
                        </div>
                        <p className="text-white/40 text-xs">
                            © 2026 Masal Spice Co. All rights reserved.
                        </p>
                    </div>

                    {/* Developer Credit */}
                    <div className="text-center md:text-left">
                        <p className="text-white/60 text-sm font-medium tracking-wide">
                            Designed & Developed by <span className="text-spice-saffron hover:text-spice-red transition-colors cursor-pointer">Rohil technologies</span>
                        </p>
                    </div>

                    {/* Links & Social */}
                    <div className="flex flex-col items-center md:items-end gap-3">
                        <div className="flex gap-6 text-[10px] uppercase tracking-widest text-white/50">
                            <Link to="/about" className="hover:text-spice-saffron transition-colors">Our Story</Link>
                            <Link to="/contact" className="hover:text-spice-saffron transition-colors">Contact Us</Link>
                            <Link to="/legal-policy" className="hover:text-spice-saffron transition-colors">Privacy Policy</Link>
                        </div>
                        <div className="flex gap-4">
                            {FooterItems.social.map((item) => {
                                const Icon = item.icon
                                return (
                                    <a key={item.name} href={item.href} className="text-white/40 hover:text-spice-saffron transition-colors">
                                        <span className="sr-only">{item.name}</span>
                                        <Icon className="w-5 h-5" />
                                    </a>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
