import { useEffect, useState } from 'react';
import { MessageCircle, Send, Video, Phone } from 'lucide-react';
import api from '../api';
import { getSocket } from '../socket';
import { useAuth } from '../context/AuthContext';

export default function Messages() {
  const { user } = useAuth();
  const [chats, setChats] = useState([]);
  const [active, setActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [notice, setNotice] = useState('');
  useEffect(() => {
    api.get('/chats').then(({data}) => { setChats(data.chats); if (data.chats[0]) setActive(data.chats[0]); }).catch(()=>setNotice('Unable to load chats'));
  }, []);
  useEffect(() => {
    if (!active) return;
    api.get(`/chats/${active._id}/messages`).then(({data})=>setMessages(data.messages));
    const socket = getSocket(); socket.emit('join-chat', active._id);
    const handler = (message) => { if (message.chatId === active._id) setMessages(prev => [...prev, message]); };
    socket.on('new-message', handler);
    return () => socket.off('new-message', handler);
  }, [active?._id]);
  async function send(e) {
    e.preventDefault(); if (!text.trim() || !active) return;
    const body = text.trim(); setText('');
    const {data} = await api.post(`/chats/${active._id}/messages`, {text: body});
    setMessages(prev=>[...prev, data.message]);
    getSocket().emit('send-message', {chatId: active._id, text: body});
  }
  async function startChat(personId) {
    try { const {data} = await api.post(`/chats/direct/${personId}`); setActive(data.chat); setChats(prev=>[data.chat,...prev.filter(c=>c._id!==data.chat._id)]); }
    catch(e) { setNotice(e.response?.data?.message || 'Connect with this person first'); }
  }
  const other = (chat) => chat?.participants?.find(p=>String(p._id)!==String(user?.id)) || chat?.participants?.[0];
  return <div className="page"><div className="page-title"><div><span className="eyebrow">REAL-TIME COMMUNICATION</span><h1>Messages</h1><p>Keep conversations and collaborations moving.</p></div></div>{notice && <div className="notice">{notice}</div>}
    <div className="chat-layout"><aside className="chat-list"><div className="chat-list-title"><b>Conversations</b><span>{chats.length}</span></div>{chats.map(chat=><button key={chat._id} className={`chat-person ${active?._id===chat._id?'selected':''}`} onClick={()=>setActive(chat)}><div className="avatar">{other(chat)?.name?.[0] || '?'}</div><div><b>{chat.isGroup?chat.groupName:other(chat)?.name}</b><small>{other(chat)?.role || 'Community member'}</small></div></button>)}{chats.length===0 && <p className="muted pad">No chats yet. Connect with someone in My Network to start a conversation.</p>}</aside>
    <section className="chat-window">{active ? <><div className="chat-header"><div className="avatar">{other(active)?.name?.[0] || '?'}</div><div><b>{active.isGroup?active.groupName:other(active)?.name}</b><small>{other(active)?.role}</small></div><div className="chat-actions"><button title="Voice call" onClick={()=>setNotice('Voice calling UI is the next WebRTC implementation step.')}><Phone size={18}/></button><button title="Video call" onClick={()=>setNotice('Video calling UI is the next WebRTC implementation step.')}><Video size={18}/></button></div></div>
      <div className="message-list">{messages.map((m,i)=>{const mine=String(m.sender?._id || m.sender)===String(user?.id);return <div className={`message-row ${mine?'mine':''}`} key={m._id||i}><div className="bubble">{m.text}<small>{m.createdAt?new Date(m.createdAt).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):''}</small></div></div>})}</div>
      <form className="message-compose" onSubmit={send}><input value={text} onChange={e=>setText(e.target.value)} placeholder="Write a message…" /><button className="primary" aria-label="Send"><Send size={17}/></button></form>
    </> : <div className="empty-chat"><MessageCircle size={42}/><h3>Your conversations live here</h3><p>Accept a connection request and start chatting.</p></div>}</section></div>
  </div>;
}
