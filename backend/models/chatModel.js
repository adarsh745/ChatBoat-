const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: "You are a helpful, premium AI Assistant. Keep your responses concise, intelligent, and well-formatted using Standard Markdown."
});

class ChatModel {
  static async generateReply(message, previousMessages = []) {
    try {
      // Map OpenAI/Custom history format to Gemini format
      // Gemini expects: { role: "user" | "model", parts: [{ text: "..." }] }
      const history = previousMessages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      const chatSession = model.startChat({
        history: history,
      });

      const result = await chatSession.sendMessage(message);
      return result.response.text();

    } catch (error) {
      console.error("Gemini API ERROR:", error);
      throw error;
    }
  }
}

module.exports = ChatModel;