import React, { useEffect, useRef } from 'react'
import { Box, Typography, Fade, CircularProgress } from '@mui/material'
import ChatMessage from './ChatMessage'
import { Message } from '../types'

interface ChatHistoryProps {
  messages: Message[]
  isLoading?: boolean
}

const ChatHistory: React.FC<ChatHistoryProps> = ({ messages, isLoading = false }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <Box
      sx={{
        flex: 1,
        overflow: 'auto',
        background: 'transparent',
        minHeight: '400px',
        position: 'relative',
        '&::-webkit-scrollbar': {
          width: '6px',
        },
        '&::-webkit-scrollbar-track': {
          background: 'rgba(45, 45, 66, 0.1)',
          borderRadius: '10px',
        },
        '&::-webkit-scrollbar-thumb': {
          background: 'rgba(108, 92, 231, 0.3)',
          borderRadius: '10px',
          '&:hover': {
            background: 'rgba(108, 92, 231, 0.5)',
          },
        },
      }}
    >
      {messages.length === 0 ? (
        <Box
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          height="100%"
          color="text.secondary"
          px={4}
        >
          <Box
            sx={{
              background: 'linear-gradient(135deg, rgba(108, 92, 231, 0.1) 0%, rgba(253, 121, 168, 0.1) 100%)',
              borderRadius: '20px',
              p: 4,
              textAlign: 'center',
              border: '1px solid rgba(108, 92, 231, 0.2)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Typography 
              variant="h6" 
              sx={{ 
                mb: 2, 
                fontWeight: 600,
                background: 'linear-gradient(135deg, #6c5ce7 0%, #fd79a8 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              欢迎使用 AI 智能助手！👋
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              开始与您的 AI 助手对话吧。
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ opacity: 0.8 }}>
              有任何问题都可以问我，我很乐意帮助您！
            </Typography>
          </Box>
        </Box>
      ) : (
        <Box sx={{ pt: 2, pb: 1 }}>
          {messages.map((message, index) => (
            <Fade
              key={message.id}
              in={true}
              timeout={300}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div>
                <ChatMessage message={message} />
              </div>
            </Fade>
          ))}
        </Box>
      )}
      
      {isLoading && (
        <Fade in={isLoading}>
          <Box 
            display="flex" 
            alignItems="center"
            justifyContent="flex-start" 
            mb={2}
            px={4}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(45, 45, 66, 0.6)',
                borderRadius: '20px 20px 20px 4px',
                p: 2,
                border: '1px solid rgba(45, 45, 66, 0.8)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CircularProgress 
                size={16} 
                sx={{ 
                  mr: 2,
                  color: 'primary.main',
                }} 
              />
              <Typography 
                variant="body2" 
                color="text.secondary"
                sx={{ 
                  fontSize: '0.875rem',
                  fontStyle: 'italic',
                }}
              >
                AI 正在思考中...
              </Typography>
            </Box>
          </Box>
        </Fade>
      )}
      
      <div ref={messagesEndRef} />
    </Box>
  )
}

export default ChatHistory