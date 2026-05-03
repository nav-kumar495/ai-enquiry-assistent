import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Paper, 
  Typography, 
  TextField, 
  IconButton, 
  AppBar, 
  Toolbar,
  Avatar,
  CircularProgress,
  Fab,
  Tooltip
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const App = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [userId] = useState(() => "user_" + Math.random().toString(36).substring(7));
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now() + Math.random(), sender: 'You', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.text, userId }),
      });
      const data = await res.json();
      const botMessage = { id: Date.now() + Math.random(), sender: 'Bot', text: data.reply };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error communicating with server:", error);
      const errorMessage = { id: Date.now() + Math.random(), sender: 'Bot', text: "Sorry, I'm having trouble connecting to the server. Is backend running?" };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      bgcolor: '#e5ddd5', 
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Roboto, sans-serif'
    }}>
      <Container maxWidth="md" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: { xs: 0, sm: 2 }, height: '100vh' }}>
        <Paper elevation={4} sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          height: '100%',
          maxHeight: { xs: '100vh', sm: '90vh' },
          borderRadius: { xs: 0, sm: 4 },
          overflow: 'hidden'
        }}>
          <AppBar position="static" sx={{ bgcolor: '#075e54', flexShrink: 0 }}>
            <Toolbar>
              <Avatar sx={{ bgcolor: '#128c7e', mr: 2 }}>
                <SmartToyIcon />
              </Avatar>
              <Typography variant="h6" component="div">
                AI Enquiry Assistant
              </Typography>
            </Toolbar>
          </AppBar>

          <Box sx={{ 
            flexGrow: 1, 
            p: 2, 
            overflowY: 'auto', 
            bgcolor: '#efeae2', 
            backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
            backgroundRepeat: 'repeat'
          }}>
            {messages.length === 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Box sx={{ bgcolor: '#fff3c2', p: 1.5, borderRadius: 2, boxShadow: 1, textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary">
                    Send a message to start conversing with the AI Assistant.
                  </Typography>
                </Box>
              </Box>
            )}
            
            {messages.map((msg) => {
              const isUser = msg.sender === 'You';
              return (
                <Box key={msg.id} sx={{ 
                  display: 'flex', 
                  justifyContent: isUser ? 'flex-end' : 'flex-start',
                  mb: 2
                }}>
                  <Box sx={{ 
                    maxWidth: '75%', 
                    p: 1.5, 
                    borderRadius: 2, 
                    borderTopRightRadius: isUser ? 0 : 8,
                    borderTopLeftRadius: isUser ? 8 : 0,
                    bgcolor: isUser ? '#dcf8c6' : '#ffffff', 
                    boxShadow: '0 1px 1px rgba(0,0,0,0.1)'
                  }}>
                    <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                      {msg.text}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
            
            {isLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2 }}>
                <Box sx={{ 
                  p: 1.5, 
                  borderRadius: 2, 
                  borderTopLeftRadius: 0,
                  bgcolor: '#ffffff', 
                  boxShadow: 1,
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <CircularProgress size={20} sx={{ color: '#075e54', mr: 1 }} />
                  <Typography variant="body2" color="text.secondary">Bot is typing...</Typography>
                </Box>
              </Box>
            )}
            <div ref={messagesEndRef} />
          </Box>

          <Box sx={{ 
            p: 2, 
            bgcolor: '#f0f0f0', 
            display: 'flex', 
            alignItems: 'center',
            flexShrink: 0
          }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              sx={{ 
                bgcolor: '#ffffff', 
                borderRadius: 8,
                '& fieldset': { border: 'none' },
                input: { py: 1.5, px: 2 }
              }}
            />
            <IconButton 
              color="primary" 
              onClick={handleSend} 
              disabled={!input.trim() || isLoading}
              sx={{ 
                ml: 1.5, 
                bgcolor: '#128c7e', 
                color: 'white', 
                '&:hover': { bgcolor: '#075e54' },
                '&.Mui-disabled': { bgcolor: '#cccccc', color: '#888888' }
              }}
            >
              <SendIcon />
            </IconButton>
          </Box>
        </Paper>
      </Container>
      
      <Tooltip title="Chat via WhatsApp" placement="left">
        <Fab 
          color="success" 
          aria-label="whatsapp"
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            bgcolor: '#25D366',
            '&:hover': { bgcolor: '#128C7E' },
            zIndex: 1000
          }}
          onClick={() => window.open('https://wa.me/14155238886?text=Hi', '_blank', 'noopener,noreferrer')}
        >
          <WhatsAppIcon sx={{ color: 'white', fontSize: 32 }} />
        </Fab>
      </Tooltip>
    </Box>
  );
}

export default App;
