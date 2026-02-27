import ProductHero from '../components/Product/ProductHero';
import ProductShowcase from '../components/Product/ProductShowcase';
// import SpiceGuide from '../components/Product/SpiceGuide';

const ProductsPage = () => {
    return (
        <main className="bg-white">
            <ProductHero />
            <ProductShowcase />
            {/* <SpiceGuide /> */}
        </main>
    );
};

export default ProductsPage;
