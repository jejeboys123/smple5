import { GoogleGenAI } from "@google/genai";
import { Article, Message } from "@shared/schema";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "" 
});

export async function generateChatResponse(
  userMessage: string,
  article: Article,
  conversationHistory: Message[]
): Promise<string> {
  try {
    // Build conversation context
    const contextMessages = conversationHistory
      .slice(-10) // Keep last 10 messages for context
      .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
      .join('\n');

    const systemPrompt = `You are EthOS Agent, an AI assistant specialized in discussing the EthOS (Ethereum Operating System). Always respond in English only.

Title: "${article.title}"
Author: ${article.author}
Published: ${article.publishDate}

Article Content:
${article.content}

Additional Important Information:
- EthOS Contract Address (CA): 0x8164B40840418C77A68F6f9EEdB5202b36d8b288
- DEX Trading Link: https://dexscreener.com/ethereum/0xd277b8bef27af6c2dc0a8aeddd23a57637892270

Your role:
1. Answer questions about the article content accurately
2. Provide clarification about EthOS features, tokens, and mechanics
3. Share contract address and trading information when asked
4. Help users understand complex DeFi concepts
5. Stay focused on EthOS-related topics

Previous conversation context:
${contextMessages}

Always respond in English. Provide helpful, concise responses about EthOS ecosystem, contract details, and trading information.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        maxOutputTokens: 1000,
      },
      contents: userMessage,
    });

    const aiResponse = response.text;
    
    if (!aiResponse || aiResponse.trim().length === 0) {
      throw new Error("Empty response from AI service");
    }

    return aiResponse.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    
    // Provide fallback response based on keywords
    return generateFallbackResponse(userMessage, article);
  }
}

function generateFallbackResponse(userMessage: string, article: Article): string {
  const lowerMessage = userMessage.toLowerCase();
  
  // Comprehensive knowledge base for EthOS
  const knowledgeBase: Record<string, string> = {
    "eth os": "EthOS is a social DeFi pumpware operating system with 7 gamified mechanics that generate ETH through engagement.",
    "ethos": "EthOS is a social DeFi pumpware operating system with 7 gamified mechanics that generate ETH through engagement.",
    "eos": "EOS is the main token of EthOS. It gives you ETH from trading volume across all tokens, with no need to stake or lock.",
    "air": "$AIR is a reward token you can earn from the gamified airdrop and daily interactions like saying GM.",
    "flywheel": "The flywheel is a self-reinforcing system where all token activity feeds value back to EOS holders.",
    "burn": "Burning EOS gives you BOOST, which increases your APY and promotes your favorite tokens on the platform.",
    "boost": "BOOST is a non-transferable internal token that increases your APY from EOS farming.",
    "reflections": "Reflections are ETH rewards distributed to EOS holders based on trading volume from the entire ecosystem.",
    "gamified": "EthOS features 7 gamified mechanics that let you create, boost, farm, and interact socially.",
    "participate": "You can start by farming $AIR, saying GM daily, and exploring the token ecosystem powered by EOS.",
    "pumpware": "Pumpware refers to how EthOS generates revenue and encourages activity through token-based incentives.",
    "sandbox": "EthOS is a social DeFi sandbox that allows you to create, trade, communicate, and participate all in one place.",
    "apy": "Your APY from EOS farming can be increased by burning EOS to get BOOST.",
    "farming": "Farming $AIR is one way to participate and earn rewards in the EthOS ecosystem.",
    "gm": "Saying GM is a daily interaction that can give you $AIR rewards in the EthOS gamification system.",
    "ca": "EthOS Contract Address (CA): 0x8164B40840418C77A68F6f9EEdB5202b36d8b288",
    "contract": "EthOS Contract Address (CA): 0x8164B40840418C77A68F6f9EEdB5202b36d8b288",
    "address": "EthOS Contract Address (CA): 0x8164B40840418C77A68F6f9EEdB5202b36d8b288",
    "buy": "You can buy EthOS tokens on DEX: https://dexscreener.com/ethereum/0xd277b8bef27af6c2dc0a8aeddd23a57637892270",
    "purchase": "You can buy EthOS tokens on DEX: https://dexscreener.com/ethereum/0xd277b8bef27af6c2dc0a8aeddd23a57637892270",
    "dex": "You can trade EthOS on DEX: https://dexscreener.com/ethereum/0xd277b8bef27af6c2dc0a8aeddd23a57637892270",
    "trade": "You can trade EthOS on DEX: https://dexscreener.com/ethereum/0xd277b8bef27af6c2dc0a8aeddd23a57637892270"
  };

  // Check for keyword matches (prioritize specific contract address queries)
  if (lowerMessage.includes('ca') || lowerMessage.includes('contract') || lowerMessage.includes('address')) {
    return 'EthOS Contract Address (CA): 0x8164B40840418C77A68F6f9EEdB5202b36d8b288\n\nYou can also trade on DEX: https://dexscreener.com/ethereum/0xd277b8bef27af6c2dc0a8aeddd23a57637892270';
  }
  
  for (const [keyword, response] of Object.entries(knowledgeBase)) {
    if (lowerMessage.includes(keyword)) {
      return response;
    }
  }
  
  // Summary and general questions
  if (lowerMessage.includes('summary') || lowerMessage.includes('summarize')) {
    return `The article "${article.title}" discusses EthOS as a social DeFi operating system with 7 gamified mechanics, EOS token that provides ETH rewards, and $AIR token for daily interactions.`;
  }
  
  if (lowerMessage.includes('author') || lowerMessage.includes('when') || lowerMessage.includes('published')) {
    return `This article was written by ${article.author} and published on ${article.publishDate}.`;
  }
  
  if (lowerMessage.includes('how') || lowerMessage.includes('start') || lowerMessage.includes('begin')) {
    return 'You can start by farming $AIR, saying GM daily, and exploring the token ecosystem powered by EOS.';
  }
  
  if (lowerMessage.includes('where') && (lowerMessage.includes('buy') || lowerMessage.includes('purchase'))) {
    return 'You can buy EthOS tokens on DEX: https://dexscreener.com/ethereum/0xd277b8bef27af6c2dc0a8aeddd23a57637892270\n\nContract Address: 0x8164B40840418C77A68F6f9EEdB5202b36d8b288';
  }
  
  return 'Sorry, I can only answer questions about the EthOS article. Try asking about EOS, $AIR, flywheel, BOOST, reflections, contract address, or how to buy tokens.';
}
