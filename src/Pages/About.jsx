import React from 'react';
import AboutHero from '../components/About/AboutHero';
import VisionMission from '../components/About/VisionMission';
import GunturHeritage from '../components/About/GunturHeritage';
import GlobalImpact from '../components/About/GlobalImpact';
import ProductRange from '../components/About/ProductRange';

const AboutPage = () => {
    return (
        <main className="bg-white">
            <AboutHero />
            <VisionMission />
            <ProductRange />
            <GunturHeritage />
            <GlobalImpact />
        </main>
    );
};

export default AboutPage;
