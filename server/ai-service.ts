import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export interface ModelInfo {
  id: string;
  name: string;
  provider: string;
  capabilities: string[];
  unrestricted?: boolean;
  description?: string;
}

// Curated list of unrestricted and capable models
export const AVAILABLE_MODELS: ModelInfo[] = [
  {
    id: "meta-llama/Meta-Llama-3.1-8B-Instruct",
    name: "Llama 3.1 8B Instruct",
    provider: "Meta",
    capabilities: ["Chat", "Code", "Fast"],
    unrestricted: true,
    description: "Fast, unrestricted open model for general tasks"
  },
  {
    id: "mistralai/Mixtral-8x7B-Instruct-v0.1",
    name: "Mixtral 8x7B",
    provider: "Mistral AI",
    capabilities: ["Chat", "Code", "Analysis"],
    unrestricted: true,
    description: "Powerful mixture of experts model"
  },
  {
    id: "mistralai/Mistral-7B-Instruct-v0.2",
    name: "Mistral 7B v0.2",
    provider: "Mistral AI",
    capabilities: ["Chat", "Code", "Fast"],
    unrestricted: true,
    description: "Efficient and capable instruction-tuned model"
  },
  {
    id: "microsoft/phi-2",
    name: "Phi-2",
    provider: "Microsoft",
    capabilities: ["Code", "Reasoning"],
    unrestricted: true,
    description: "Compact yet powerful reasoning model"
  },
  {
    id: "HuggingFaceH4/zephyr-7b-beta",
    name: "Zephyr 7B Beta",
    provider: "Hugging Face",
    capabilities: ["Chat", "Helpful"],
    unrestricted: true,
    description: "Helpful assistant without excessive restrictions"
  },
];

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export class AIService {
  async chat(messages: ChatMessage[], modelId?: string): Promise<string> {
    const model = modelId || AVAILABLE_MODELS[0].id;
    
    try {
      let fullResponse = "";
      
      for await (const chunk of hf.chatCompletionStream({
        model,
        messages: messages.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        max_tokens: 2000,
        temperature: 0.7,
      })) {
        if (chunk.choices && chunk.choices.length > 0) {
          const delta = chunk.choices[0].delta;
          if (delta.content) {
            fullResponse += delta.content;
          }
        }
      }
      
      return fullResponse;
    } catch (error: any) {
      console.error("AI Service Error:", error);
      throw new Error(`AI service failed: ${error.message}`);
    }
  }

  async *chatStream(messages: ChatMessage[], modelId?: string): AsyncGenerator<string, void, unknown> {
    const model = modelId || AVAILABLE_MODELS[0].id;
    
    try {
      for await (const chunk of hf.chatCompletionStream({
        model,
        messages: messages.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        max_tokens: 2000,
        temperature: 0.7,
      })) {
        if (chunk.choices && chunk.choices.length > 0) {
          const delta = chunk.choices[0].delta;
          if (delta.content) {
            yield delta.content;
          }
        }
      }
    } catch (error: any) {
      console.error("AI Stream Error:", error);
      throw new Error(`AI stream failed: ${error.message}`);
    }
  }

  async generateEmbedding(text: string): Promise<number[] | null> {
    try {
      const response = await hf.featureExtraction({
        model: "sentence-transformers/all-MiniLM-L6-v2",
        inputs: text,
      });
      
      if (Array.isArray(response)) {
        // Handle nested arrays (response is number[][])
        if (response.length > 0 && Array.isArray(response[0])) {
          return response[0] as number[];
        }
        return response as number[];
      }
      
      return null;
    } catch (error: any) {
      console.error("Embedding Error:", error);
      return null;
    }
  }

  getAvailableModels(): ModelInfo[] {
    return AVAILABLE_MODELS;
  }

  findModel(query: string): ModelInfo[] {
    const lowerQuery = query.toLowerCase();
    return AVAILABLE_MODELS.filter(
      model =>
        model.name.toLowerCase().includes(lowerQuery) ||
        model.provider.toLowerCase().includes(lowerQuery) ||
        model.capabilities.some(cap => cap.toLowerCase().includes(lowerQuery))
    );
  }
}

export const aiService = new AIService();
