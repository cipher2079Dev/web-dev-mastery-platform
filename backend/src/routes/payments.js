const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { authenticate } = require('../middleware/authMiddleware');

// Route to create a payment
router.post('/create', authenticate, paymentController.createPayment);

// Route to retrieve payment history
router.get('/history', authenticate, paymentController.getPaymentHistory);

// Route to handle payment success
router.get('/success', paymentController.paymentSuccess);

// Route to handle payment cancellation
router.get('/cancel', paymentController.paymentCancel);

module.exports = router;