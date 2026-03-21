import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import * as storage from "./storage";
import { compare } from "bcrypt";
import { RegisterUser, LoginUser, BloodDonation, CampaignInput, EquipmentRequestInput, StoryInput } from "./types";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function registerRoutes(app: Express): Promise<Server> {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is missing. Chat functionality will be limited.");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  const availableModels = [
     "gemini-2.5-flash",
     "gemini-2.5-pro",
     "gemini-3-flash"
   ];

  // --- 1. USER AUTHENTICATION ---
  
  app.get("/api/user", async (req: Request, res: Response) => {
    // If we had sessions, we'd check req.session.userId here.
    // For now, since we aren't using a real session store yet, 
    // let's at least return a 401 so the frontend knows no one is logged in.
    res.status(401).json({ message: "Not logged in" });
  });

  app.post("/api/register", async (req: Request, res: Response) => {
    try {
      const existingUser = await storage.getUserByUsername(req.body.username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }
      const user = await storage.createUser(req.body as RegisterUser);
      res.status(201).json(user);
    } catch (error: any) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Error registering user: " + (error.message || "Unknown error") });
    }
  });

  app.post("/api/login", async (req: Request, res: Response) => {
    try {
      const user = await storage.getUserByUsername(req.body.username);
      if (!user || !(await compare(req.body.password, user.password))) {
        return res.status(401).json({ message: "Invalid username or password" });
      }
      const { password, ...userInfo } = user;
      // Return user directly to match frontend AuthContext logic
      res.json(userInfo);
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

  // --- 2. BLOOD DONATION ---

  app.get("/api/donate", async (req: Request, res: Response) => {
    try {
      const donations = await storage.getAllDonations();
      res.json(donations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch donations" });
    }
  });

  app.post("/api/donate", async (req: Request, res: Response) => {
    try {
      const result = await storage.saveBloodDonation(req.body as BloodDonation);
      res.status(201).json(result);
    } catch (error: any) {
      console.error("Donation submission error:", error);
      res.status(500).json({ message: "Failed to submit donation request: " + (error.message || "Unknown error") });
    }
  });

  // --- 3. CAMPAIGNS ---

  app.get("/api/campaigns", async (req: Request, res: Response) => {
    try {
      const campaigns = await storage.getAllCampaigns();
      res.json(campaigns);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch campaigns" });
    }
  });

  app.post("/api/campaigns", async (req: Request, res: Response) => {
    try {
      const campaign = await storage.saveFundCampaign(req.body as CampaignInput);
      res.status(201).json(campaign);
    } catch (error: any) {
      console.error("Campaign submission error:", error);
      res.status(500).json({ message: "Failed to create campaign: " + (error.message || "Unknown error") });
    }
  });

  // --- 4. MEDICAL EQUIPMENT ---

  app.get("/api/equipment", async (req: Request, res: Response) => {
    try {
      const equipment = await storage.getAllEquipment();
      res.json(equipment);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch equipment requests" });
    }
  });

  app.post("/api/equipment", async (req: Request, res: Response) => {
    try {
      const request = await storage.saveEquipmentRequest(req.body as EquipmentRequestInput);
      res.status(201).json(request);
    } catch (error: any) {
      console.error("Equipment submission error:", error);
      res.status(500).json({ message: "Failed to submit equipment request: " + (error.message || "Unknown error") });
    }
  });

  // --- 5. STORIES ---

  app.get("/api/stories", async (req: Request, res: Response) => {
    try {
      const stories = await storage.getStories();
      res.json(stories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stories" });
    }
  });

  app.post("/api/stories", async (req: Request, res: Response) => {
    try {
      const story = await storage.saveStory(req.body as StoryInput);
      res.status(201).json(story);
    } catch (error) {
      res.status(500).json({ message: "Failed to post story" });
    }
  });

  // --- 6. STATS & LEADERBOARD ---

  app.get("/api/user/stats/:userId", async (req: Request, res: Response) => {
    try {
      const stats = await storage.getUserStats(req.params.userId);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user stats" });
    }
  });

  app.get("/api/leaderboard", async (req: Request, res: Response) => {
    try {
      const leaderboard = await storage.getLeaderboard();
      res.json(leaderboard);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  // --- 6. CHATBOT ---

  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ message: "Message is required" });
      }

      const prompt = `You are CBA Assistant, a helpful AI for a platform called CBA (Community Blood & Assistance). 
      The platform helps with blood donation, medical equipment sharing, and fundraising for medical expenses.
      Answer the following user query about these topics: ${message}`;

      let lastError: any;
      for (const modelName of availableModels) {
        try {
          console.log(`Attempting Gemini API call with model: ${modelName}`);
          const model = genAI.getGenerativeModel({ model: modelName });
          const result = await model.generateContent(prompt);
          const response = await result.response;
          const text = response.text();
          console.log(`Successfully received response from model: ${modelName}`);
          return res.json({ text });
        } catch (error: any) {
          console.error(`Gemini API error with model ${modelName}:`);
          console.error(`- Message: ${error.message}`);
          console.error(`- Status: ${error.status || error.statusCode || 'Unknown'}`);
          console.error(`- Full Error Object:`, JSON.stringify(error, null, 2));
          lastError = error;
          continue;
        }
      }

      throw lastError;
    } catch (error: any) {
      console.error("Gemini API error (all models failed):", error);
      res.status(500).json({ 
        message: "Failed to get AI response",
        errorDetails: error.message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}