const express = require('express');
const router = express.Router();
const userService = require('../services/userService');

// Get user demo status
router.get('/demo-status', async (req, res) => {
  try {
    const userId = req.headers['user-id'] || 'demo';
    const status = await userService.getDemoStatus(userId);
    res.json({ success: true, data: status });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Activate demo
router.post('/activate-demo', async (req, res) => {
  try {
    const userId = req.body.userId || `user_${Date.now()}`;
    const result = await userService.activateDemo(userId);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Check subscription status
router.get('/subscription', async (req, res) => {
  try {
    const userId = req.headers['user-id'] || 'demo';
    const subscription = await userService.getSubscription(userId);
    res.json({ success: true, data: subscription });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Record payment (manual verification)
router.post('/payment', async (req, res) => {
  try {
    const { userId, amount, transactionId, upiId } = req.body;
    
    // Verify payment details
    const result = await userService.recordPayment({
      userId,
      amount,
      transactionId,
      upiId,
      status: 'pending' // Manual verification required
    });
    
    res.json({ 
      success: true, 
      message: 'Payment recorded. Access will be activated within 15 minutes after verification.',
      data: result 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;

