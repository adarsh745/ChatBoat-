const ChatModel = require('../models/chatModel');

const generateChatResponse = async (req, res) => {
  try {
    const { message, previousMessages = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const reply = await ChatModel.generateReply(message, previousMessages);
    res.json({ reply });

  } catch (error) {
    console.error('Error in chat controller:', error);
    res.status(500).json({ error: 'Failed to communicate with the AI provider. Please verify your API key and connection.' });
  }
};

module.exports = {
  generateChatResponse
};
