import React, { useState, KeyboardEvent } from 'react'
import { Box, TextField, IconButton, Paper, Button } from '@mui/material'
import { Send } from '@mui/icons-material'

interface ChatInputProps {
  onSendMessage: (message: string) => void
  disabled?: boolean
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled = false }) => {
  const [message, setMessage] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim())
      setMessage('')
    }
  }

  const handleKeyPress = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleSend()
    }
  }

  return (
    <Box sx={{ p: 3, borderTop: '1px solid', borderColor: 'divider' }}>
      <Paper 
        elevation={0}
        sx={{ 
          background: 'rgba(45, 45, 66, 0.3)',
          border: `2px solid ${isFocused ? 'rgba(108, 92, 231, 0.5)' : 'rgba(45, 45, 66, 0.5)'}`,
          borderRadius: '20px',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(10px)',
          '&:hover': {
            border: '2px solid rgba(108, 92, 231, 0.3)',
          }
        }}
      >
        <Box 
          display="flex" 
          alignItems="flex-end" 
          gap={{ xs: 1, sm: 1.5 }}
          sx={{ p: { xs: 1.5, sm: 2 } }}
        >
          <Box sx={{ flex: 1 }}>
            <TextField
              fullWidth
              multiline
              maxRows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="输入您的消息... (Shift + Enter 换行)"
              disabled={disabled}
              variant="standard"
              InputProps={{
                disableUnderline: true,
                sx: {
                  color: 'white',
                  fontSize: '1rem',
                  '& .MuiInputBase-input': {
                    py: 1.5,
                    px: 2,
                    '&::placeholder': {
                      color: 'rgba(255, 255, 255, 0.5)',
                      opacity: 1,
                    },
                  },
                },
              }}
            />
          </Box>

          <Button
            variant="contained"
            onClick={handleSend}
            disabled={disabled || !message.trim()}
            startIcon={<Send sx={{ fontSize: { xs: '18px', sm: '20px' } }} />}
            sx={{ 
              background: message.trim() && !disabled
                ? 'linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)'
                : 'rgba(108, 92, 231, 0.3)',
              color: 'white',
              minWidth: { xs: '70px', sm: '80px' },
              height: { xs: '40px', sm: '44px' },
              borderRadius: '12px',
              transition: 'all 0.3s ease',
              textTransform: 'none',
              fontWeight: 600,
              fontSize: { xs: '0.85rem', sm: '0.95rem' },
              '&:hover': {
                background: message.trim() && !disabled
                  ? 'linear-gradient(135deg, #5f4fcf 0%, #9582f7 100%)'
                  : 'rgba(108, 92, 231, 0.4)',
                transform: message.trim() && !disabled ? 'scale(1.02)' : 'none',
                boxShadow: message.trim() && !disabled
                  ? '0 4px 20px rgba(108, 92, 231, 0.4)'
                  : 'none',
              },
              '&:disabled': {
                background: 'rgba(108, 92, 231, 0.2)',
                color: 'rgba(255, 255, 255, 0.4)',
                transform: 'none',
              }
            }}
          >
            发送
          </Button>
        </Box>
      </Paper>
    </Box>
  )
}

export default ChatInput