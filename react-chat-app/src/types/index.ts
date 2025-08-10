export interface Message {
  id: string
  content: string
  timestamp: string
  role: 'user' | 'assistant'
  model?: string
}

export interface ChatResponse {
  message: string
  timestamp: string
  model: string
}

export interface SendMessageInput {
  message: string
  conversationId?: string
  model?: string
}