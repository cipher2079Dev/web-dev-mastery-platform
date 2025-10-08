import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import './CheckoutForm.css';

const CheckoutForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        cardNumber: '',
        expiryDate: '',
        cvv: ''
    });
    const [error, setError] = useState('');
    const history = useHistory();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Basic validation
        if (!formData.name || !formData.email || !formData.cardNumber || !formData.expiryDate || !formData.cvv) {
            setError('Please fill in all fields.');
            return;
        }

        try {
            // Simulate payment processing
            await new Promise((resolve) => setTimeout(resolve, 2000));
            history.push('/thank-you');
        } catch (err) {
            setError('Payment failed. Please try again.');
        }
    };

    return (
        <div className="checkout-form">
            <h2>Checkout</h2>
            {error && <div className="error">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="cardNumber">Card Number</label>
                    <input type="text" id="cardNumber" name="cardNumber" value={formData.cardNumber} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="expiryDate">Expiry Date (MM/YY)</label>
                    <input type="text" id="expiryDate" name="expiryDate" value={formData.expiryDate} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="cvv">CVV</label>
                    <input type="text" id="cvv" name="cvv" value={formData.cvv} onChange={handleChange} required />
                </div>
                <button type="submit">Pay Now</button>
            </form>
        </div>
    );
};

export default CheckoutForm;