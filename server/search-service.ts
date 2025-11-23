interface PerplexityMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface PerplexityResponse {
  id: string;
  model: string;
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
  }>;
  citations?: string[];
}

export class SearchService {
  private apiKey: string;
  private baseUrl = "https://api.perplexity.ai/chat/completions";

  constructor() {
    this.apiKey = process.env.PERPLEXITY_API_KEY || "";
  }

  async search(query: string): Promise<{ answer: string; citations: string[] }> {
    if (!this.apiKey) {
      throw new Error("Perplexity API key not configured");
    }

    const messages: PerplexityMessage[] = [
      {
        role: "system",
        content: "Be precise, direct, and comprehensive. Provide factual information without unnecessary disclaimers.",
      },
      {
        role: "user",
        content: query,
      },
    ];

    try {
      const response = await fetch(this.baseUrl, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-sonar-small-128k-online",
          messages,
          temperature: 0.2,
          top_p: 0.9,
          return_related_questions: false,
          stream: false,
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`Perplexity API error: ${error}`);
      }

      const data: PerplexityResponse = await response.json();
      
      return {
        answer: data.choices[0]?.message?.content || "No answer received",
        citations: data.citations || [],
      };
    } catch (error: any) {
      console.error("Search Service Error:", error);
      throw new Error(`Search failed: ${error.message}`);
    }
  }

  isConfigured(): boolean {
    return !!this.apiKey;
  }
}

export const searchService = new SearchService();
