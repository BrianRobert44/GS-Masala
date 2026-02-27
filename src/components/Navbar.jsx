import { motion, useScroll, useTransform } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50)
    })
  }, [scrollY])

  const NAV_ITEMS = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Product', path: '/product' },
    { label: 'Contact', path: '/contact' },
    { label: 'Legal Policy', path: '/legal-policy' },
  ]


  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-2xl' : 'bg-transparent py-8'
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-spice-red to-spice-saffron" />
          <h1 className="text-2xl font-serif font-bold text-white tracking-widest uppercase">
            GS Spices
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 ml-auto">
          {NAV_ITEMS.map(({ label, path }) => (
            <Link
              key={label}
              to={path}
              className="text-sm font-medium text-white hover:text-spice-saffron transition-colors tracking-widest uppercase"
            >
              {label}
            </Link>
          ))}
        </div>

      </div>
    </motion.nav>
  )
}

export default Navbar
