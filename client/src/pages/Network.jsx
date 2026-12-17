import { useEffect, useState } from 'react';
import { Search, UserPlus, Check, X, Users } from 'lucide-react';
import api from '../api';

const roles = ['all', 'student', 'recruiter', 'professional', 'mentor', 'expert'];
export default function Network() {
  const [users, setUsers] = useState([]);
  const [connections, setConnections] = useState([]);
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('all');
  const [notice, setNotice] = useState('');
  const load = async () => {
    const params = {}; if (query) params.q = query; if (role !== 'all') params.role = role;
    const [u, c] = await Promise.all([api.get('/users', { params }), api.get('/connections')]);
    setUsers(u.data.users); setConnections(c.data.connections);
  };
  useEffect(() => { load().catch(e => setNotice(e.response?.data?.message || 'Could not load network')); }, [query, role]);
  async function connect(id) { try { await api.post(`/connections/${id}`); setNotice('Connection request sent.'); load(); } catch(e) { setNotice(e.response?.data?.message || 'Unable to send request'); } }
  async function respond(id, status) { await api.patch(`/connections/${id}`, { status }); load(); }
  const sentTo = new Set(connections.map(c => String(c.recipient?._id || c.recipient)));
  const pending = connections.filter(c => c.status === 'pending' && String(c.recipient?._id || c.recipient));
  return <div className="page"><div className="page-title"><div><span className="eyebrow">COMMUNITY</span><h1>Discover your network</h1><p>Find people who can learn, build and grow with you.</p></div><div className="title-icon"><Users/></div></div>
    {notice && <div className="notice">{notice}<button onClick={() => setNotice('')}>×</button></div>}
    <div className="toolbar"><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, headline or skill"/></div><select value={role} onChange={e=>setRole(e.target.value)}>{roles.map(r=><option key={r} value={r}>{r === 'all' ? 'All roles' : r[0].toUpperCase()+r.slice(1)}</option>)}</select></div>
    <div className="people-grid">{users.map(person => {
      const existing = connections.find(c => [String(c.requester?._id || c.requester), String(c.recipient?._id || c.recipient)].includes(String(person._id)));
      return <article className="person-card" key={person._id}><div className="person-top"><div className="avatar large">{person.name?.[0]?.toUpperCase()}</div><span className="role-chip">{person.role}</span></div><h3>{person.name}</h3><p className="person-headline">{person.headline || person.company || 'Building a career on SkillForge'}</p><div className="skill-list">{(person.skills || []).slice(0,3).map(s=><span key={s}>{s}</span>)}</div>
        {existing?.status === 'accepted' ? <button className="secondary full" disabled><Check size={16}/> Connected</button> :
         existing?.status === 'pending' ? <button className="secondary full" disabled>Request pending</button> :
         <button className="primary full" onClick={()=>connect(person._id)}><UserPlus size={16}/> Connect</button>}
      </article>;
    })}{users.length===0 && <div className="empty-state">No people found. Try another search or role.</div>}</div>
    <section className="subsection"><h2>Connection requests</h2>{connections.filter(c=>c.status==='pending').map(c=><div className="request-row" key={c._id}><div className="avatar">{c.requester?.name?.[0] || '?'}</div><div className="request-info"><b>{c.requester?.name || 'User'}</b><small>{c.requester?.role || 'member'} wants to connect</small></div><button className="small primary" onClick={()=>respond(c._id,'accepted')}><Check size={15}/> Accept</button><button className="small secondary" onClick={()=>respond(c._id,'rejected')}><X size={15}/> Decline</button></div>)}</section>
  </div>;
}
