import React from 'react';
import './PricingCards.css';

const PricingCards = () => {
  const pricingOptions = [
    {
      title: 'Basic Plan',
      price: '$19.99/month',
      features: ['Access to all courses', 'Community support', 'Basic quizzes'],
      buttonLabel: 'Choose Basic',
    },
    {
      title: 'Pro Plan',
      price: '$39.99/month',
      features: ['Access to all courses', 'Priority support', 'Advanced quizzes', 'Downloadable resources'],
      buttonLabel: 'Choose Pro',
    },
    {
      title: 'Premium Plan',
      price: '$59.99/month',
      features: ['Access to all courses', 'One-on-one mentoring', 'Advanced quizzes', 'Downloadable resources', 'Exclusive webinars'],
      buttonLabel: 'Choose Premium',
    },
  ];

  return (
    <div className="pricing-cards">
      {pricingOptions.map((option, index) => (
        <div className="pricing-card" key={index}>
          <h3>{option.title}</h3>
          <p className="price">{option.price}</p>
          <ul>
            {option.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
          <button className="pricing-button">{option.buttonLabel}</button>
        </div>
      ))}
    </div>
  );
};

export default PricingCards;