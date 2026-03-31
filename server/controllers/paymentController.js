import Stripe from 'stripe';
import Order from '../models/Order.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = async (req, res, next) => {
  try {
    const { items, totalAmount, orderId } = req.body;

    if (totalAmount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        userId: req.user.userId,
        orderId: orderId
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    next(error);
  }
};

export const confirmPayment = async (req, res, next) => {
  try {
    const { paymentIntentId, orderId } = req.body;

    // Retrieve payment intent to verify it's succeeded
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ message: 'Payment not completed' });
    }

    // Update order
    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        paymentStatus: 'completed',
        transactionId: paymentIntentId,
        orderStatus: 'processing'
      },
      { new: true }
    );

    res.json({
      message: 'Payment confirmed successfully',
      order
    });
  } catch (error) {
    next(error);
  }
};

export const handleWebhook = async (req, res, next) => {
  try {
    const sig = req.headers['stripe-signature'];
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        // Update order status
        await Order.findByIdAndUpdate(
          paymentIntent.metadata.orderId,
          { paymentStatus: 'completed', orderStatus: 'processing' }
        );
        break;
      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object;
        await Order.findByIdAndUpdate(
          failedPayment.metadata.orderId,
          { paymentStatus: 'failed' }
        );
        break;
    }

    res.json({ received: true });
  } catch (error) {
    next(error);
  }
};
