
import { useState } from 'react';
import api from '../api';
import { Sparkles, Send, Bot, User, LoaderCircle } from 'lucide-react';

export default function AICareerAssistant() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'Hello! I am SkillForge AI, your personal career assistant. Ask me about placements, coding, DSA, resumes, interviews or career planning!'
    }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!prompt.trim() || loading) return;

    const question = prompt.trim();

    setMessages(prev => [
      ...prev,
      { role: 'user', text: question }
    ]);

    setPrompt('');
    setLoading(true);

    try {
      const response = await api.post('/ai/career-assistant', {
        prompt: question
      });

      setMessages(prev => [
        ...prev,
        {
          role: 'ai',
          text: response.data.answer || 'No response received.'
        }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'ai',
          text: error.response?.data?.message ||
            'Unable to connect to AI. Please check your server and API configuration.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      padding: '30px',
      maxWidth: '1000px',
      margin: 'auto'
    }}>
      <h1 style={{display:'flex', alignItems:'center', gap:'12px'}}>
        <Sparkles color="#7552d9" />
        AI Career Assistant
      </h1>

      <p style={{color:'#777'}}>
        Your personal AI mentor for placements, interviews and career growth.
      </p>

      <div style={{
        background:'#fff',
        borderRadius:'16px',
        padding:'24px',
        marginTop:'25px',
        minHeight:'400px',
        boxShadow:'0 4px 20px rgba(0,0,0,0.05)'
      }}>
        <div style={{
          height:'400px',
          overflowY:'auto',
          display:'flex',
          flexDirection:'column',
          gap:'18px',
          marginBottom:'20px'
        }}>
          {messages.map((msg, index) => (
            <div key={index} style={{
              display:'flex',
              gap:'12px',
              alignItems:'flex-start',
              justifyContent: msg.role === 'user'
                ? 'flex-end' : 'flex-start'
            }}>
              {msg.role === 'ai' && <Bot color="#7552d9" />}

              <div style={{
                background: msg.role === 'user'
                  ? '#7552d9' : '#f3f0ff',
                color: msg.role === 'user' ? '#fff' : '#222',
                padding:'14px 18px',
                borderRadius:'12px',
                maxWidth:'75%',
                whiteSpace:'pre-wrap',
                lineHeight:'1.6'
              }}>
                {msg.text}
              </div>

              {msg.role === 'user' && <User color="#7552d9" />}
            </div>
          ))}

          {loading && (
            <div style={{display:'flex', gap:'10px', color:'#7552d9'}}>
              <LoaderCircle className="animate-spin" />
              SkillForge AI is thinking...
            </div>
          )}
        </div>

        <form onSubmit={sendMessage} style={{
          display:'flex',
          gap:'10px'
        }}>
          <input
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="Ask anything about your career..."
            style={{
              flex:1,
              padding:'15px',
              border:'1px solid #ddd',
              borderRadius:'10px',
              outline:'none'
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              background:'#7552d9',
              color:'#fff',
              border:'none',
              borderRadius:'10px',
              padding:'0 22px',
              cursor:'pointer'
            }}
          >
            <Send size={20}/>
          </button>
        </form>
      </div>
    </div>
  );
}
