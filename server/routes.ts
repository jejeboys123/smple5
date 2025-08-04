import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema } from "@shared/schema";
import { generateChatResponse } from "./services/gemini";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get article content
  app.get("/api/article", async (req, res) => {
    try {
      const article = await storage.getArticle();
      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }
      res.json(article);
    } catch (error) {
      console.error("Error fetching article:", error);
      res.status(500).json({ message: "Failed to fetch article" });
    }
  });

  // Get chat messages for a session
  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const messages = await storage.getMessagesBySession(sessionId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Send a message and get AI response
  app.post("/api/chat/:sessionId/message", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const validatedData = insertMessageSchema.parse({
        ...req.body,
        sessionId,
        role: "user"
      });

      // Save user message
      const userMessage = await storage.createMessage(validatedData);

      // Get article content for context
      const article = await storage.getArticle();
      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }

      // Get conversation history
      const conversationHistory = await storage.getMessagesBySession(sessionId);

      // Generate AI response
      const aiResponse = await generateChatResponse(
        validatedData.content,
        article,
        conversationHistory
      );

      // Save AI response
      const aiMessage = await storage.createMessage({
        sessionId,
        content: aiResponse,
        role: "assistant"
      });

      res.json({
        userMessage,
        aiMessage
      });
    } catch (error) {
      console.error("Error processing message:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to process message" 
      });
    }
  });

  // Reset conversation
  app.delete("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      await storage.clearSession(sessionId);
      res.json({ message: "Conversation reset successfully" });
    } catch (error) {
      console.error("Error resetting conversation:", error);
      res.status(500).json({ message: "Failed to reset conversation" });
    }
  });

  // Generate new session ID
  app.post("/api/chat/new-session", async (req, res) => {
    try {
      const sessionId = randomUUID();
      res.json({ sessionId });
    } catch (error) {
      console.error("Error creating session:", error);
      res.status(500).json({ message: "Failed to create session" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
