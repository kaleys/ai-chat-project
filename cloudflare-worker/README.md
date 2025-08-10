# DeepSeek GraphQL Worker

A Cloudflare Worker that provides a GraphQL API for interacting with DeepSeek's AI models.

## Features

- GraphQL API with Query and Mutation support
- DeepSeek AI integration
- Conversation caching with KV storage
- CORS enabled for frontend integration

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   - Copy `.env.example` to `.env.local`
   - Add your DeepSeek API key to `DEEPSEEK_API_KEY`

3. Deploy to Cloudflare:
   ```bash
   npm run deploy
   ```

## API Usage

### GraphQL Endpoint
- **URL**: `https://your-worker.your-subdomain.workers.dev/graphql`

### Queries

```graphql
query {
  chat(message: "Hello, how are you?") {
    message
    timestamp
    model
  }
}
```

### Mutations

```graphql
mutation {
  sendMessage(input: {
    message: "What is the weather today?"
    conversationId: "conv-123"
    model: "deepseek-chat"
  }) {
    message
    timestamp
    model
  }
}
```

## Environment Variables

- `DEEPSEEK_API_KEY`: Your DeepSeek API key (required)
- `ENVIRONMENT`: Set to "production" or "development"