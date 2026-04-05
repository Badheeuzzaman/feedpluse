// src/services/gemini.service.js
const axios = require("axios");

const analyzeFeedback = async (title, description) => {
  try {
    const prompt = `
    Analyze this product feedback.
    Return ONLY valid JSON:
    {
      "category": "",
      "sentiment": "",
      "priority_score": 1,
      "summary": "",
      "tags": []
    }

    Title: ${title}
    Description: ${description}
    `;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      }
    );

    const text = response.data.candidates[0].content.parts[0].text;

    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error.message);
    return null; // handle gracefully ✔
  }
};

module.exports = { analyzeFeedback };