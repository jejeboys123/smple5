import { type User, type InsertUser, type Message, type InsertMessage, type Article, type InsertArticle } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Message operations
  createMessage(message: InsertMessage): Promise<Message>;
  getMessagesBySession(sessionId: string): Promise<Message[]>;
  clearSession(sessionId: string): Promise<void>;
  
  // Article operations
  getArticle(): Promise<Article | undefined>;
  createArticle(article: InsertArticle): Promise<Article>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private messages: Map<string, Message>;
  private articles: Map<string, Article>;

  constructor() {
    this.users = new Map();
    this.messages = new Map();
    this.articles = new Map();
    
    // Initialize with sample article
    this.initializeArticle();
  }

  private async initializeArticle() {
    const article: InsertArticle = {
      title: "EthOS: Ethereum Operating System - Revolutionary DeFi Sandbox",
      author: "EthOS Development Team",
      publishDate: "August 4, 2025",
      content: `Welcome to the Ethereum Operating System—the first-of-its-kind revenue generating pumpware technology built as a social DeFi sandbox that is filled with composable elements so you can create, trade, communicate, and participate—all in one place.

EthOS is a recursive flywheel that incentivizes participation through gamified layers, social interactions, and native token rewards like $EOS and $AIR. Every element you interact with feeds into the system's value loop—giving back to users while sustaining the ecosystem.

Core Features & Mechanics:
• 7 Gamified Mechanics - Create, boost, farm, and interact socially within the ecosystem
• EOS Token - Main token that generates ETH from trading volume across all tokens, no staking required
• $AIR Token - Reward token earned from gamified airdrops and daily interactions like saying GM
• BOOST System - Non-transferable internal token that increases APY from EOS farming
• Burn Mechanism - Burning EOS gives you BOOST and promotes your favorite tokens

The Flywheel System:
The recursive flywheel is a self-reinforcing system where all token activity feeds value back to EOS holders. Every trade, interaction, and participation creates value that circulates throughout the ecosystem, ensuring sustainable growth and rewards.

Reflections & Rewards:
EthOS features a unique reflections system where ETH rewards are distributed to EOS holders based on trading volume from the entire ecosystem. This creates passive income opportunities without requiring staking or locking tokens.

Getting Started:
You can start participating by:
• Farming $AIR tokens through daily activities
• Saying GM daily to earn rewards
• Exploring the token ecosystem powered by EOS
• Burning EOS to get BOOST and increase your APY
• Engaging with the 7 gamified mechanics

Innovation in Social DeFi:
EthOS represents a new paradigm that combines social elements with financial tools in a gamified sandbox environment. The composable nature allows for continuous innovation while maintaining blockchain security and transparency.`
    };
    
    await this.createArticle(article);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = { 
      ...insertMessage, 
      id, 
      timestamp: new Date() 
    };
    this.messages.set(id, message);
    return message;
  }

  async getMessagesBySession(sessionId: string): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter(message => message.sessionId === sessionId)
      .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }

  async clearSession(sessionId: string): Promise<void> {
    const messagesToDelete = Array.from(this.messages.entries())
      .filter(([_, message]) => message.sessionId === sessionId)
      .map(([id, _]) => id);
    
    messagesToDelete.forEach(id => this.messages.delete(id));
  }

  async getArticle(): Promise<Article | undefined> {
    return Array.from(this.articles.values())[0];
  }

  async createArticle(insertArticle: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const article: Article = { ...insertArticle, id };
    this.articles.set(id, article);
    return article;
  }
}

export const storage = new MemStorage();
