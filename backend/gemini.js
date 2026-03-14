// backend/gemini.js
const axios = require("axios");

const API_KEY = "AIzaSyBPpBGydqK_nMCUmLVdz4cLccrHmbXJ8yE"; // your Gemini API key

async function generateAIResponse(moodText) {
  try {
    const response = await axios.post(
      "https://api.generativeai.google/v1beta2/models/text-bison-001:generate",
      {
        prompt: moodText,
        maxOutputTokens: 200
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_KEY}`
        }
      }
    );

    return response.data.candidates[0].output;
  } catch (err) {
    console.error("Gemini error:", err);
    return "Sorry, AI is unavailable right now.";
  }
}

module.exports = { generateAIResponse };