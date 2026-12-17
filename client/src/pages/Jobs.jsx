import { useEffect, useState } from 'react';
import { BriefcaseBusiness, MapPin } from 'lucide-react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function Jobs() {
  const { user } = useAuth();
  const [jobs,setJobs]=useState([]);
  const [form,setForm]=useState({title:'',company:'',description:'',type:'internship',location:'Remote',skills:''});
  const [message,setMessage]=useState('');
  const canPost=['recruiter','professional','expert'].includes(user?.role);
  const load=()=>api.get('/jobs').then(({data})=>setJobs(data.jobs)).catch(()=>setMessage('Could not load opportunities'));
  useEffect(()=>{load()},[]);
  async function submit(e){e.preventDefault();try{await api.post('/jobs',{...form,skills:form.skills.split(',').map(s=>s.trim()).filter(Boolean)});setMessage('Opportunity published');setForm({...form,title:'',company:'',description:'',skills:''});load()}catch(err){setMessage(err.response?.data?.message||'Unable to publish')}}
  return <div className="page"><div className="page-title"><div><span className="eyebrow">CAREER OPPORTUNITIES</span><h1>Jobs & internships</h1><p>Discover your next opportunity or share one with the community.</p></div></div>{message&&<div className="notice">{message}</div>}
  {canPost&&<form className="post-job" onSubmit={submit}><h2>Post an opportunity</h2><div className="form-grid"><input placeholder="Job title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required/><input placeholder="Company" value={form.company} onChange={e=>setForm({...form,company:e.target.value})} required/><select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option value="internship">Internship</option><option value="job">Full-time job</option></select><input placeholder="Location (or Remote)" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/><input className="wide" placeholder="Skills, comma separated" value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})}/><textarea className="wide" placeholder="Describe the opportunity" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} required/></div><button className="primary">Publish opportunity</button></form>}
  <div className="job-grid">{jobs.map(job=><article className="job-card" key={job._id}><div className="job-icon"><BriefcaseBusiness/></div><span className="role-chip">{job.type}</span><h3>{job.title}</h3><b>{job.company}</b><p><MapPin size={14}/> {job.location}</p><p className="job-description">{job.description}</p><div className="skill-list">{job.skills?.map(s=><span key={s}>{s}</span>)}</div><small>Posted by {job.postedBy?.name || 'Community member'}</small></article>)}{jobs.length===0&&<div className="empty-state">No opportunities posted yet. Check back soon.</div>}</div></div>;
}
