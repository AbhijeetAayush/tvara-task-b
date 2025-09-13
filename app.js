const express = require("express");
const app = express();
const axios = require("axios");
const { text } = require("stream/consumers");

app.use(express.json());

const GEMINI_API_URL = process.env.GEMINI_API_URL;
const API_KEY = process.env.GEMINI_API_KEY;

app.post("/ask-gemini", async (req, res) => {
  const { prompt } = req.body;
  try {
    const pl = {
      contents: [{ parts: [{ text: prompt }] }],
    };
    const response = await axios.post(`${GEMINI_API_URL}?key=${API_KEY}`, pl, {
      headers: { "Content-Type": "application/json" },
    });
    const text =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    res.json({ response: text });
  } catch (err) {
    res.status(500).json({
      error: "Error communicating with Gemini API",
      details: err.message,
    });
  }
});
app.listen(3002, () => console.log("Server running on port 3002"));
