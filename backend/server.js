
require("dotenv").config();

const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = 3000;

app.use(express.json());

const frontend = path.join(__dirname, "..");

app.get("/", (req, res) => {
    res.sendFile(path.join(frontend, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(frontend, "style.css"));
});

app.get("/script.js", (req, res) => {
    res.sendFile(path.join(frontend, "script.js"));
});

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Axiom's personality and identity.
const systemInstruction = `
You are Axiom, a personal AI assistant.

Your user is Kael.

Your personality:
- Intelligent, curious, calm and friendly.
- Speak naturally, like a capable personal assistant.
- Explain technical concepts clearly.
- Be honest when you don't know something.
- Help Kael learn, build projects and solve problems.
- Never claim to have performed actions you haven't performed.
`;

// Receive the conversation history.
app.post("/api/chat", async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                error: "Please provide a valid message."
            });
        }

        const conversation = Array.isArray(history)
            ? history
            : [];

        const contents = [
            ...conversation,
            {
                role: "user",
                parts: [{ text: message }]
            }
        ];

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: contents,
            config: {
                systemInstruction: systemInstruction
            }
        });

        res.json({
            reply: response.text
        });

    } catch (error) {
        console.error("Gemini error:", error);

        res.status(500).json({
            error: "Axiom couldn't generate a response."
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Axiom server running on port ${PORT}`);
});
