import React from 'react';
import PricingCards from '../components/payment/PricingCards';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';

const PricingPage = () => {
    return (
        <div>
            <Header />
            <main>
                <h1>Choose Your Plan</h1>
                <p>Select a pricing plan that suits your needs.</p>
                <PricingCards />
            </main>
            <Footer />
        </div>
    );
};

export default PricingPage;