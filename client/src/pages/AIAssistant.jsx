
import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, Trash2 } from 'lucide-react';
import api from '../api';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm your SkillForge AI career assistant. I can help you with DSA, coding, resumes, interviews, career planning and more. What would you like to achieve today?"
    }
  ]);

  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!prompt.trim() || loading) return;

    const question = prompt.trim();

    setMessages(prev => [
      ...prev,
      { role: 'user', content: question }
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
          role: 'assistant',
          content: response.data.answer || 'I could not generate a response.'
        }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: error.response?.data?.message ||
            'Something went wrong. Please check your server and Gemini API configuration.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    'Create a 30-day Java DSA roadmap',
    'Prepare me for technical interviews',
    'How can I improve my resume?',
    'Suggest AI and ML projects'
  ];

  return (
    <div className="ai-page">
      <div className="ai-heading">
        <div>
          <span className="eyebrow">YOUR PERSONAL CAREER MENTOR</span>
          <h1>SkillForge AI Assistant</h1>
          <p>Learn smarter. Prepare better. Build your future.</p>
        </div>
        <div className="ai-icon"><Sparkles size={27}/></div>
      </div>

      <div className="ai-chat-card">
        <div className="ai-chat-header">
          <div className="ai-bot-avatar"><Bot size={23}/></div>
          <div>
            <strong>SkillForge AI</strong>
            <small><span className="online-dot"/> Powered by Gemini</small>
          </div>
          <button
            className="ai-clear"
            onClick={() => setMessages([{
              role: 'assistant',
              content: 'Hello! What career goal can I help you achieve today?'
            }])}
            title="Clear conversation"
          >
            <Trash2 size={18}/>
          </button>
        </div>

        <div className="ai-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`ai-message ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'assistant' ? <Bot size={18}/> : <User size={18}/>}
              </div>
              <div className="message-content">
                <small>{msg.role === 'assistant' ? 'SkillForge AI' : 'You'}</small>
                <p>{msg.content}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="ai-message assistant">
              <div className="message-avatar"><Bot size={18}/></div>
              <div className="message-content">
                <small>SkillForge AI</small>
                <p className="typing">Thinking...</p>
              </div>
            </div>
          )}
          <div ref={bottomRef}/>
        </div>

        {messages.length === 1 && (
          <div className="ai-suggestions">
            <strong>Try asking me</strong>
            <div>
              {suggestions.map((item, i) => (
                <button key={i} onClick={() => setPrompt(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        <form className="ai-input-area" onSubmit={sendMessage}>
          <input
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="Ask anything about your career..."
            disabled={loading}
          />
          <button type="submit" disabled={loading || !prompt.trim()}>
            <Send size={19}/>
          </button>
        </form>
        <p className="ai-disclaimer">SkillForge AI can make mistakes. Verify important career information.</p>
      </div>
    </div>
  );
}
