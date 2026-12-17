import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles } from 'lucide-react';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try { isRegister ? await register(form) : await login({ email: form.email, password: form.password }); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || 'Something went wrong'); }
    finally { setBusy(false); }
  }
  return <div className="auth-page"><div className="auth-art"><div className="brand light"><span className="brand-mark">S</span>SkillForge AI</div><div className="art-copy"><span className="eyebrow">YOUR CAREER. YOUR COMMUNITY.</span><h1>Forge meaningful connections. Build your future.</h1><p>A place to meet collaborators, find mentors, discover opportunities and grow together.</p><div className="art-pills"><span>Connect</span><span>Collaborate</span><span>Grow</span></div></div><div className="art-footer">A stronger career starts with a stronger network.</div></div>
  <div className="auth-form-wrap"><form className="auth-card" onSubmit={submit}><div className="mobile-brand brand"><span className="brand-mark">S</span>SkillForge AI</div><div className="icon-tile"><Sparkles/></div><h2>{isRegister ? 'Create your account' : 'Welcome back'}</h2><p className="muted">{isRegister ? 'Join a community built around your future.' : 'Sign in to continue building your future.'}</p>
  {isRegister && <><label>Full name</label><input name="name" value={form.name} onChange={change} placeholder="Your name" required/><label>I am joining as</label><select name="role" value={form.role} onChange={change}><option value="student">Student</option><option value="recruiter">Recruiter</option><option value="professional">Working professional</option><option value="mentor">Mentor</option><option value="expert">Industry expert</option></select></>}
  <label>Email address</label><input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" required/><label>Password</label><input type="password" name="password" value={form.password} onChange={change} placeholder="At least 8 characters" minLength="8" required/>
  {error && <div className="error">{error}</div>}<button className="primary full" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}</button>
  <p className="switch-auth">{isRegister ? 'Already have an account?' : "Don't have an account?"} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create account'}</Link></p>
  </form></div></div>;
}
