require("dotenv").config();

const express = require("express");
const OpenAI = require("openai");

const app = express();

const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.post("/chat", async (req, res) => {
    try {
        const message = req.body.message;

        if (!message || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        const response = await client.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [
                { role: "user", content: message }
            ]
        });

        res.json({
            answer: response.choices[0].message.content
        });

    } catch (error) {
        console.error("AI Error:", error.message);

        res.status(500).json({
            error: "Naly AI couldn't respond. Please try again."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Naly AI running on port ${PORT}`);
});
