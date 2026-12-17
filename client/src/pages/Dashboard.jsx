import { Link } from 'react-router-dom';
import { ArrowUpRight, Users, MessageCircle, BriefcaseBusiness, Sparkles, Compass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  return <div className="page">
    <section className="welcome-card"><div><span className="eyebrow">YOUR SPACE TO GROW</span><h1>Welcome, {user?.name?.split(' ')[0]}.</h1><p>Build your network, exchange ideas and move closer to your career goals.</p><Link className="button-link" to="/network">Discover your network <ArrowUpRight size={16}/></Link></div><div className="welcome-orb"><Sparkles size={54}/></div></section>
    <div className="section-heading"><div><span className="eyebrow">GET STARTED</span><h2>Your career workspace</h2></div></div>
    <div className="feature-grid">
      <Link to="/network" className="feature-card"><div className="feature-icon violet"><Users/></div><h3>Build your network</h3><p>Meet students, mentors, recruiters and professionals.</p><span>Explore people <ArrowUpRight size={15}/></span></Link>
      <Link to="/messages" className="feature-card"><div className="feature-icon blue"><MessageCircle/></div><h3>Start conversations</h3><p>Chat with your accepted connections in real time.</p><span>Open messages <ArrowUpRight size={15}/></span></Link>
      <Link to="/jobs" className="feature-card"><div className="feature-icon green"><BriefcaseBusiness/></div><h3>Find opportunities</h3><p>Explore jobs and internships shared by the community.</p><span>Browse opportunities <ArrowUpRight size={15}/></span></Link>
      <div className="feature-card"><div className="feature-icon amber"><Sparkles/></div><h3>AI career assistant</h3><p>Ask for guidance on skills, interviews and career planning.</p><Link to="/profile">Complete your profile <ArrowUpRight size={15}/></Link></div>
    </div>
    <div className="tip-card"><Compass/><div><b>Make your profile work for you</b><p>Add your skills, education and a short headline so the right people can discover you.</p></div><Link to="/profile">Edit profile</Link></div>
  </div>;
}
