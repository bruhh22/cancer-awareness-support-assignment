import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import QuoteSection from '../components/QuoteSection';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className="font-sans antialiased text-gray-900 bg-white min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <Hero />
                <QuoteSection />
                <ContactForm />
            </main>
            <Footer />
        </div>
    );
};

export default Home;