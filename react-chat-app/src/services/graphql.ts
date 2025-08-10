import { GraphQLClient } from 'graphql-request'
import { ChatResponse, SendMessageInput } from '../types'

const endpoint = process.env.REACT_APP_GRAPHQL_ENDPOINT || 'http://localhost:8787/graphql'

const client = new GraphQLClient(endpoint, {
  headers: {
    'Content-Type': 'application/json',
  },
})

const SEND_MESSAGE_MUTATION = `
  mutation SendMessage($input: MessageInput!) {
    sendMessage(input: $input) {
      message
      timestamp
      model
    }
  }
`

const CHAT_QUERY = `
  query Chat($message: String!) {
    chat(message: $message) {
      message
      timestamp
      model
    }
  }
`

export class ChatService {
  static async sendMessage(input: SendMessageInput): Promise<ChatResponse> {
    try {
      const response = await client.request<{ sendMessage: ChatResponse }>(
        SEND_MESSAGE_MUTATION,
        { input }
      )
      return response.sendMessage
    } catch (error) {
      console.error('Error sending message:', error)
      throw new Error('Failed to send message')
    }
  }

  static async chat(message: string): Promise<ChatResponse> {
    try {
      const response = await client.request<{ chat: ChatResponse }>(
        CHAT_QUERY,
        { message }
      )
      return response.chat
    } catch (error) {
      console.error('Error in chat:', error)
      throw new Error('Failed to get chat response')
    }
  }
}