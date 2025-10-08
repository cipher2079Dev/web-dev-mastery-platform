// This file contains the payment controller for handling payment-related operations.

const Payment = require('../models/Payment');
const User = require('../models/User');
const stripe = require('../config/stripe');

// Create a new payment
exports.createPayment = async (req, res) => {
    const { amount, currency, source } = req.body;

    try {
        // Create a new charge with Stripe
        const charge = await stripe.charges.create({
            amount,
            currency,
            source,
        });

        // Save payment details to the database
        const payment = new Payment({
            userId: req.user.id,
            amount: charge.amount,
            currency: charge.currency,
            status: charge.status,
            paymentMethod: charge.payment_method,
        });

        await payment.save();

        res.status(201).json({
            success: true,
            data: payment,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Payment processing failed',
            error: error.message,
        });
    }
};

// Retrieve payment history for a user
exports.getPaymentHistory = async (req, res) => {
    try {
        const payments = await Payment.find({ userId: req.user.id });

        res.status(200).json({
            success: true,
            data: payments,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve payment history',
            error: error.message,
        });
    }
};