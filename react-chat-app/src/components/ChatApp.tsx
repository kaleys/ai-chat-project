/** @format */

import React, { useState } from 'react'
import {
  Box,
  Container,
  Paper,
  Typography,
  Alert,
  IconButton,
  Avatar,
  Fade
} from '@mui/material'
import { SmartToy, Settings } from '@mui/icons-material'
import ChatHistory from './ChatHistory'
import ChatInput from './ChatInput'
import { ChatService } from '../services/graphql'
import { Message } from '../types'

const ChatApp: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      timestamp: new Date().toISOString(),
      role: 'user'
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)
    setError(null)

    try {
      const response = await ChatService.sendMessage({
        message: content,
        conversationId: `chat-${Date.now()}`
      })

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response.message,
        timestamp: response.timestamp,
        role: 'assistant',
        model: response.model
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (err) {
      setError('获取 AI 回复失败，请重试。')
      console.error('Chat error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box
      sx={{
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Container maxWidth="lg" sx={{ height: '95vh', display: 'flex' }}>
        <Paper
          elevation={24}
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            background: 'rgba(26, 26, 46, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(108, 92, 231, 0.2)',
            borderRadius: '24px'
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              p: 3,
              borderBottom: '1px solid',
              borderColor: 'divider',
              background:
                'linear-gradient(90deg, rgba(108, 92, 231, 0.1) 0%, rgba(253, 121, 168, 0.1) 100%)'
            }}
          >
            <Avatar
              sx={{
                bgcolor: 'primary.main',
                mr: 2,
                width: 48,
                height: 48,
                background: 'linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)'
              }}
            >
              <SmartToy />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                AI 聊天工具人
              </Typography>
              <Typography variant="body2" color="text.secondary">
                由 DeepSeek 驱动 • {messages.length} 条消息
              </Typography>
            </Box>
            <IconButton
              sx={{
                color: 'text.secondary',
                '&:hover': {
                  bgcolor: 'rgba(108, 92, 231, 0.1)',
                  color: 'primary.main'
                }
              }}
            >
              <Settings />
            </IconButton>
          </Box>

          {/* Error Alert */}
          {error && (
            <Fade in={!!error}>
              <Alert
                severity="error"
                sx={{
                  m: 2,
                  borderRadius: 2,
                  backgroundColor: 'rgba(244, 67, 54, 0.1)',
                  border: '1px solid rgba(244, 67, 54, 0.2)',
                  '& .MuiAlert-icon': {
                    color: '#ff6b6b'
                  }
                }}
                onClose={() => setError(null)}
              >
                {error}
              </Alert>
            </Fade>
          )}

          {/* Chat Content */}
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            <ChatHistory messages={messages} isLoading={isLoading} />
            <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}

export default ChatApp
