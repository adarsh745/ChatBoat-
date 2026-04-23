const express = require('express');
const router = express.Router();
const { generateChatResponse } = require('../controllers/chatController');

// Define route for /api/chat
router.post('/', generateChatResponse);

module.exports = router;
