import { useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [form,setForm]=useState({headline:'',bio:'',skills:'',education:'',company:''});
  const [message,setMessage]=useState('');
  useEffect(()=>{if(user)setForm({headline:user.headline||'',bio:user.bio||'',skills:(user.skills||[]).join(', '),education:user.education||'',company:user.company||''})},[user]);
  async function save(e){e.preventDefault();try{await api.patch('/users/profile',{...form,skills:form.skills.split(',').map(s=>s.trim()).filter(Boolean)});setMessage('Profile updated. Refresh to see the latest profile details.')}catch(e){setMessage(e.response?.data?.message||'Unable to update profile')}}
  return <div className="page"><div className="page-title"><div><span className="eyebrow">YOUR PROFESSIONAL IDENTITY</span><h1>My profile</h1><p>Help the community understand who you are and what you are building.</p></div></div><form className="profile-form" onSubmit={save}><div className="profile-identity"><div className="avatar huge">{user?.name?.[0]?.toUpperCase()}</div><div><h2>{user?.name}</h2><span className="role-chip">{user?.role}</span><p>{user?.email}</p></div></div><label>Professional headline</label><input value={form.headline} onChange={e=>setForm({...form,headline:e.target.value})} placeholder="e.g. CSE student | React developer | Aspiring engineer"/><label>About me</label><textarea rows="4" value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})} placeholder="Tell people about your goals and interests"/><label>Skills (comma separated)</label><input value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})} placeholder="React, Node.js, MongoDB"/><label>Education</label><input value={form.education} onChange={e=>setForm({...form,education:e.target.value})} placeholder="University / degree"/><label>Company / organization</label><input value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="Optional"/>{message&&<div className="notice">{message}</div>}<button className="primary">Save profile</button></form></div>;
}
