const { GoogleGenerativeAI } = require("@google/generative-ai");
const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");
const cors = require("cors");
const { environments } = require("../environments/environment.development");

const app = express();
app.use(express.json());
app.use(cors());

const genAI = new GoogleGenerativeAI(environments.geminiApiKey);

app.post("/summarize", async (req, res) => {
  const { url } = req.body;

  try {
    // 1. Fetch and Scrape Content
    const { data } = await axios.get(url);
    console.log("Fetched website content.");
    const $ = cheerio.load(data);
    const text = $("p").text().substring(0, 10000); // Limit text for token efficiency

    // 2. Call Gemini 1.5 Flash
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const prompt = `Please provide a concise summary of the following website content in 3-5 bullet points:\n\n${text}`;
    
    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    res.json({ summary });
  } catch (error) {
    console.error('Error summarizing website:', error.message);
    res.status(500).json({ error: 'Error summarizing website.', details: error.message });
  }
});

app.listen(3000, () => console.log("Backend running on port 3000"));
