import { createYoga, createSchema } from 'graphql-yoga'
import { deepSeekResolver } from './resolvers/deepseek'

const typeDefs = `
  type Query {
    chat(message: String!): ChatResponse!
  }

  type Mutation {
    sendMessage(input: MessageInput!): ChatResponse!
  }

  type ChatResponse {
    message: String!
    timestamp: String!
    model: String!
  }

  input MessageInput {
    message: String!
    conversationId: String
    model: String
  }
`

const resolvers = {
  Query: {
    chat: deepSeekResolver.chat,
  },
  Mutation: {
    sendMessage: deepSeekResolver.sendMessage,
  },
}

const schema = createSchema({
  typeDefs,
  resolvers,
})

const yoga = createYoga({
  schema,
  cors: {
    origin: '*',
    credentials: true,
  },
  context: ({ request, env }: { request: Request; env: Env }) => ({
    request,
    env,
  }),
})

export interface Env {
  DEEPSEEK_API_KEY: string
  ENVIRONMENT: string
  CHAT_CACHE?: KVNamespace
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    return yoga.fetch(request, { request, env, ctx })
  },
}