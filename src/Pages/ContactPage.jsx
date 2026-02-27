import React from 'react';
import ContactHero from '../components/Contact/ContactHero';
import ContactForm from '../components/Contact/ContactForm';
import ContactInfo from '../components/Contact/ContactInfo';

const ContactPage = () => {
    return (
        <main className="bg-white">
            <ContactHero />
            <ContactForm />
            <ContactInfo />
        </main>
    );
};

export default ContactPage;
