import { Env } from '../index'

interface DeepSeekMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

interface DeepSeekResponse {
  choices: Array<{
    message: {
      role: string
      content: string
    }
  }>
  model: string
}

class DeepSeekAPI {
  private apiKey: string
  private baseURL = 'https://api.deepseek.com/chat/completions'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async chat(message: string, model: string = 'deepseek-chat'): Promise<DeepSeekResponse> {
    const messages: DeepSeekMessage[] = [
      {
        role: 'user',
        content: message
      }
    ]

    const response = await fetch(this.baseURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 2000,
        temperature: 0.7,
        stream: false
      })
    })

    if (!response.ok) {
      throw new Error(`DeepSeek API error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }
}

export const deepSeekResolver = {
  chat: async (_: any, { message }: { message: string }, { env }: { env: Env }) => {
    try {
      const deepseek = new DeepSeekAPI(env.DEEPSEEK_API_KEY)
      const response = await deepseek.chat(message)
      
      return {
        message: response.choices[0]?.message?.content || 'No response',
        timestamp: new Date().toISOString(),
        model: response.model
      }
    } catch (error) {
      console.error('DeepSeek API error:', error)
      return {
        message: 'Sorry, I encountered an error processing your request.',
        timestamp: new Date().toISOString(),
        model: 'error'
      }
    }
  },

  sendMessage: async (
    _: any,
    { input }: { input: { message: string; conversationId?: string; model?: string } },
    { env }: { env: Env }
  ) => {
    try {
      const deepseek = new DeepSeekAPI(env.DEEPSEEK_API_KEY)
      const response = await deepseek.chat(input.message, input.model || 'deepseek-chat')
      
      const result = {
        message: response.choices[0]?.message?.content || 'No response',
        timestamp: new Date().toISOString(),
        model: response.model
      }

      // Optionally cache conversation if KV is available
      if (env.CHAT_CACHE && input.conversationId) {
        const cacheKey = `conversation:${input.conversationId}`
        const conversation = await env.CHAT_CACHE.get(cacheKey, 'json') || []
        conversation.push({
          userMessage: input.message,
          assistantMessage: result.message,
          timestamp: result.timestamp
        })
        await env.CHAT_CACHE.put(cacheKey, JSON.stringify(conversation))
      }

      return result
    } catch (error) {
      console.error('DeepSeek API error:', error)
      return {
        message: 'Sorry, I encountered an error processing your request.',
        timestamp: new Date().toISOString(),
        model: 'error'
      }
    }
  }
}