import React from 'react'
import { Box, Paper, Typography, Chip, Avatar, Slide } from '@mui/material'
import { Person, SmartToy } from '@mui/icons-material'
import ReactMarkdown from 'react-markdown'
import { Message } from '../types'

interface ChatMessageProps {
  message: Message
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <Slide direction={isUser ? "left" : "right"} in={true} mountOnEnter unmountOnExit>
      <Box
        display="flex"
        justifyContent={isUser ? 'flex-end' : 'flex-start'}
        alignItems="flex-start"
        mb={3}
        px={2}
      >
        {!isUser && (
          <Avatar
            sx={{
              bgcolor: 'primary.main',
              mr: 2,
              mt: 0.5,
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)',
            }}
          >
            <SmartToy fontSize="small" />
          </Avatar>
        )}
        
        <Paper
          elevation={0}
          sx={{
            maxWidth: '75%',
            p: 2.5,
            background: isUser 
              ? 'linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)'
              : 'rgba(45, 45, 66, 0.6)',
            color: 'white',
            borderRadius: isUser ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
            border: `1px solid ${isUser ? 'rgba(108, 92, 231, 0.3)' : 'rgba(45, 45, 66, 0.8)'}`,
            backdropFilter: 'blur(10px)',
            position: 'relative',
            '&::before': isUser ? {} : {
              content: '""',
              position: 'absolute',
              left: -8,
              top: 12,
              width: 0,
              height: 0,
              borderStyle: 'solid',
              borderWidth: '8px 8px 8px 0',
              borderColor: 'transparent rgba(45, 45, 66, 0.6) transparent transparent',
            },
            '&::after': isUser ? {
              content: '""',
              position: 'absolute',
              right: -8,
              top: 12,
              width: 0,
              height: 0,
              borderStyle: 'solid',
              borderWidth: '8px 0 8px 8px',
              borderColor: 'transparent transparent transparent #6c5ce7',
            } : {},
          }}
        >
          <Box mb={1.5}>
            {isUser ? (
              <Typography 
                variant="body1" 
                sx={{ 
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  fontWeight: 400,
                }}
              >
                {message.content}
              </Typography>
            ) : (
              <Box
                sx={{
                  '& p': {
                    margin: '0.5em 0',
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                  },
                  '& code': {
                    backgroundColor: 'rgba(108, 92, 231, 0.2)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '0.875rem',
                    fontFamily: 'Monaco, Consolas, monospace',
                  },
                  '& pre': {
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    padding: '12px',
                    borderRadius: '8px',
                    overflowX: 'auto',
                    marginTop: '8px',
                    border: '1px solid rgba(108, 92, 231, 0.2)',
                  },
                  '& pre code': {
                    backgroundColor: 'transparent',
                    padding: 0,
                  },
                  '& ul, & ol': {
                    paddingLeft: '20px',
                  },
                  '& li': {
                    marginBottom: '4px',
                  },
                }}
              >
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </Box>
            )}
          </Box>
          
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography 
              variant="caption" 
              sx={{ 
                opacity: 0.7,
                fontSize: '0.75rem',
                color: isUser ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.6)',
              }}
            >
              {new Date(message.timestamp).toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </Typography>
            {message.model && !isUser && (
              <Chip
                label={message.model}
                size="small"
                sx={{ 
                  ml: 1, 
                  height: 20,
                  fontSize: '0.7rem',
                  backgroundColor: 'rgba(108, 92, 231, 0.2)',
                  color: 'rgba(255,255,255,0.8)',
                  border: '1px solid rgba(108, 92, 231, 0.3)',
                  '& .MuiChip-label': {
                    px: 1,
                  }
                }}
              />
            )}
          </Box>
        </Paper>

        {isUser && (
          <Avatar
            sx={{
              bgcolor: 'secondary.main',
              ml: 2,
              mt: 0.5,
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)',
            }}
          >
            <Person fontSize="small" />
          </Avatar>
        )}
      </Box>
    </Slide>
  )
}

export default ChatMessage