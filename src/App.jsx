import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Hero from './components/Hero'
import TransformationCanvas from './components/TransformationCanvas'
import Footer from './components/Footer'
import About from './Pages/About'
import Product from './components/Product'
import ProductsPage from './Pages/ProductsPage'
import ContactPage from './Pages/ContactPage'
import LegalPolicy from './Pages/LegalPolicy'
import Process from './components/Process'


function App() {
    return (
        <div className="bg-black text-white selection:bg-spice-red/40">
            <ScrollToTop />
            <Navbar />
            <Routes>
                <Route path="/" element={
                    <>
                        <Hero />
                        <TransformationCanvas />
                        <Product />
                        <Process />
                    </>
                } />
                <Route path="/about" element={<About />} />
                <Route path="/product" element={<ProductsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/legal-policy" element={<LegalPolicy />} />

            </Routes>
            <Footer />
        </div>
    )
}

export default App
