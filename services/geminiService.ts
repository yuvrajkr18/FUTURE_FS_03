
import { GoogleGenAI, Type } from "@google/genai";
import { Product, BlogPost } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async fetchProducts(): Promise<Product[]> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate 6 premium eco-futuristic Starbucks product listings. Focus on sustainable high-tech brewing equipment and limited edition beans.",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                price: { type: Type.STRING },
                category: { type: Type.STRING },
                imageUrl: { type: Type.STRING },
                tags: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["id", "name", "description", "price", "imageUrl"]
            }
          }
        }
      });
      
      const products = JSON.parse(response.text || '[]');
      // Inject placeholder images since AI might return empty strings or bad URLs
      return products.map((p: Product, i: number) => ({
        ...p,
        imageUrl: `https://picsum.photos/seed/${p.id}/600/800`
      }));
    } catch (error) {
      console.error("Error fetching products from Gemini:", error);
      return [];
    }
  },

  async fetchBlogPosts(): Promise<BlogPost[]> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate 4 blog posts for a futuristic coffee brand website. Topics: sustainability, regenerative farming, coffee tech, and zero-waste design.",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                excerpt: { type: Type.STRING },
                content: { type: Type.STRING },
                author: { type: Type.STRING },
                date: { type: Type.STRING },
                category: { type: Type.STRING },
                imageUrl: { type: Type.STRING }
              },
              required: ["id", "title", "excerpt", "content", "author", "date"]
            }
          }
        }
      });

      const posts = JSON.parse(response.text || '[]');
      return posts.map((p: BlogPost) => ({
        ...p,
        imageUrl: `https://picsum.photos/seed/${p.id}/1200/600`
      }));
    } catch (error) {
      console.error("Error fetching blog from Gemini:", error);
      return [];
    }
  }
};
