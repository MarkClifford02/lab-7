const express = require("express");
const router = express.Router();
const { pool } = require("../db");
const { generateAIResponse } = require("../gemini");

router.post("/", async (req, res) => {
  try {
    const { full_name, mood } = req.body;

    console.log("Request body:", req.body); // for debugging

    // 1️⃣ Check/Create User
    let userId;
    const [user] = await pool.query("SELECT id FROM users WHERE full_name = ?", [full_name]);
    if (user.length === 0) {
      const [result] = await pool.query("INSERT INTO users (full_name) VALUES (?)", [full_name]);
      userId = result.insertId;
    } else {
      userId = user[0].id;
    }

    // 2️⃣ Save Mood Entry
    const [moodResult] = await pool.query(
      "INSERT INTO mood_entries (user_id, mood_text) VALUES (?, ?)",
      [userId, mood]
    );
    const moodEntryId = moodResult.insertId;

    // 3️⃣ Gemini AI Response
    const aiResponse = await generateAIResponse(mood);

    // 4️⃣ Save AI Response
    await pool.query(
      "INSERT INTO ai_responses (mood_entry_id, ai_message) VALUES (?, ?)",
      [moodEntryId, aiResponse]
    );

    // 5️⃣ Return response
    res.json({ response: aiResponse });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI processing failed" });
  }
});

module.exports = router;