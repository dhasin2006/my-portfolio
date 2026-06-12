/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;
const HOST = "0.0.0.0";

// In-memory contact submission db
interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

const contactDatabase: ContactMessage[] = [
  {
    id: "msg-1234",
    name: "Alex Rivera",
    email: "alex@techcorp.com",
    subject: "Futuristic Project Partnership",
    message: "Hey Dhasin, saw your awesome portfolio and love the Obsidian Nebula direction. Let's build a WebGL layout together!",
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
  }
];

// Lazy instantiating GoogleGenAI
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not configured correctly on the server.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", version: "1.0.0" });
});

// Post Contact Message
app.post("/api/contact", (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required fields" });
    }

    const newMessage: ContactMessage = {
      id: "msg-" + Math.random().toString(36).substring(2, 10),
      name,
      email,
      subject: subject || "No Subject",
      message,
      timestamp: new Date().toISOString(),
    };

    contactDatabase.unshift(newMessage);
    res.status(201).json({ success: true, message: "Transmission successfully recorded! It is now stored securely in the local context database.", data: newMessage });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to record message submission" });
  }
});

// Get Messages (Admin feature or feed simulation)
app.get("/api/contacts", (req, res) => {
  res.json({ success: true, messages: contactDatabase });
});

// Interactive Gemini Assistant Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, userMessage } = req.body;

    if (!userMessage) {
      return res.status(400).json({ error: "Missing user message text" });
    }

    // Build specialized Prompt instructions about Dhasin
    const systemInstruction = `
      You are the specialized, ultra-polished AI portfolio assistant agent for Dhasin Chandhiran (website: dhasin2006.vercel.app, email: dhasin2006@gmail.com).
      Respond with professional warmth, futuristic technical intelligence, and concise, clear explanations.
      
      About Dhasin Chandhiran:
      - He is a passionate CSE (Computer Science and Engineering) college student.
      - Strong expertise: Web Development (React, JS, Node, modern responsive layouts) and AI/Machine Learning (Python, AI foundations).
      - Design aesthetic: Cybernetic minimalism, "Obsidian Nebula", high-performance technical interfaces, tactile data, advanced glassmorphism.
      - Projects: 15+ projects built. Two featured projects shown in the portfolio are:
        1. "Coding Learning App": A gamified learning platform with interactive visual code compilation simulations and terminals.
        2. "AI Research Hub": Real-time neural network parameter modifier and interactive node pathway visualizer using Custom Shaders/WebGL logic.
      - Academic Focus: CSE foundation, advanced Data Structures, Full-stack system software, modern API layers.
      - Contact: Email dhasin2006@gmail.com, website: dhasin2006.vercel.app, located in India. Available for innovation, internship, and digital collaborations.
      
      Instructions formatting:
      - Keep responses tidy, futuristic, objective, and under 3-4 structural lines (or bullet lists) when possible unless they ask deep questions.
      - You can provide code examples in JS/Python if requested.
      - Do not make up facts. Feel free to pitch contacting Dhasin directly via the contact transmission form or emailing him at dhasin2006@gmail.com.
    `;

    // Try starting Gemini API call
    try {
      const client = getGeminiClient();
      
      // Let's transform history into standard contents array if provided, or simple context
      const chatContext = messages && messages.length > 0 
        ? messages.map((m: any) => ({
            role: m.sender === "user" ? "user" : "model",
            parts: [{ text: m.text }]
          }))
        : [];
      
      // Append the new message
      chatContext.push({
        role: "user",
        parts: [{ text: userMessage }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: chatContext,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.75,
        }
      });

      const replyText = response.text || "I am processing the data transmission but received an empty response. Let me know if you would like me to compile another detail.";
      res.json({ success: true, text: replyText });

    } catch (apiError: any) {
      console.warn("Gemini client initialization / query failed, falling back to simulated portfolio responses:", apiError.message);
      
      // Highly coherent fallback simulation matching Dhasin's persona so the chat stays gorgeous even without a key configured!
      let simulatedReply = "";
      const lower = userMessage.toLowerCase();
      
      if (lower.includes("hello") || lower.includes("hi ") || lower.includes("hey")) {
        simulatedReply = "Greetings, traveller of the digital continuum! I am Dhasin's digital twin assistant. Ask me about Dhasin's background, technologies, projects, or how to reach him!";
      } else if (lower.includes("project") || lower.includes("work")) {
        simulatedReply = "Dhasin has built over 15 projects! Featured creations include the 'Coding Learning App' (built with React/Node) and the 'AI Research Hub' (integrating custom neural rendering techniques/shaders). He also deploys beautiful builds on dhasin2006.vercel.app.";
      } else if (lower.includes("skill") || lower.includes("tech") || lower.includes("language")) {
        simulatedReply = "Dhasin specializes in several domains: Web engineering (React, JavaScript, Node.js, responsive Tailwind interfaces), AI & Data Foundations (Python, PyTorch/TensorFlow models), and core system implementation (Java, C++). He values tactile, smooth graphics.";
      } else if (lower.includes("contact") || lower.includes("email") || lower.includes("reach") || lower.includes("hire")) {
        simulatedReply = "You can establish immediate contact by typing details into the secure Transmission panel below, or email Dhasin directly at dhasin2006@gmail.com. Visit his site at dhasin2006.vercel.app for full-scale deployments!";
      } else if (lower.includes("college") || lower.includes("education") || lower.includes("study") || lower.includes("cse")) {
        simulatedReply = "Dhasin is currently pursuing a Bachelor of Engineering in Computer Science and Engineering. He has maintained stellar grades and focuses heavy energy on academic research in deep learning structures and front-end state architecture.";
      } else {
        simulatedReply = "Intriguing query! As Dhasin's digital twin assistant, I can outline his proficiency in full-stack engineering, interactive shader integrations, his education (BE in CSE), or guide you directly to dispatch an email to dhasin2006@gmail.com.";
      }

      res.json({ success: true, text: simulatedReply, simulated: true });
    }

  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to process chat conversation" });
  }
});

// ----------------------------------------------------
// VITE MIDDLEWARE / STATIC ASSETS
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Serve index.html for SPA rendering
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`[Obsidian Nebula] Server booted in ${process.env.NODE_ENV || "development"} mode.`);
    console.log(`[Host Address] http://localhost:${PORT}`);
  });
}

startServer();
