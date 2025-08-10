# AI Chat Application

A modern React chat interface with TypeScript and Material-UI that connects to a DeepSeek AI backend via GraphQL.

## Features

- Real-time chat interface with AI assistant
- Markdown support for AI responses
- Material-UI design system
- TypeScript for type safety
- GraphQL integration
- Responsive design

## Project Structure

```
src/
├── components/
│   ├── ChatApp.tsx        # Main chat application container
│   ├── ChatHistory.tsx    # Chat messages display area
│   ├── ChatInput.tsx      # Message input with send button
│   └── ChatMessage.tsx    # Individual message component
├── services/
│   └── graphql.ts         # GraphQL client and API calls
├── types/
│   └── index.ts          # TypeScript type definitions
├── App.tsx               # Main app component with theme
└── index.tsx            # Application entry point
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   - Copy `.env.example` to `.env.local`
   - Update `REACT_APP_GRAPHQL_ENDPOINT` with your GraphQL API URL

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

## Usage

The chat interface includes three main modules:

1. **Chat History Area**: Displays conversation history with markdown support for AI responses
2. **Input Box**: Multi-line text input with support for Shift+Enter for new lines
3. **Send Button**: Sends messages to the AI backend

## Environment Variables

- `REACT_APP_GRAPHQL_ENDPOINT`: The GraphQL API endpoint URL (required)

## Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.