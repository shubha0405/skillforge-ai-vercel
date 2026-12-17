
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate
} from 'react-router-dom';

import {
  Users,
  MessageCircle,
  BriefcaseBusiness,
  LayoutDashboard,
  LogOut,
  Sparkles,
  UserRound
} from 'lucide-react';

import { useAuth } from './context/AuthContext';

import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import Network from './pages/Network';
import Messages from './pages/Messages';
import Jobs from './pages/Jobs';
import Profile from './pages/Profile';
import AICareerAssistant from './pages/AICareerAssistant';

// Protected Routes
function Protected({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="center">Loading SkillForge AI...</div>;
  }

  return user ? children : <Navigate to="/login" replace />;
}

// Main Application Layout
function Shell({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    ["/", "Dashboard", LayoutDashboard],
    ["/network", "My Network", Users],
    ["/messages", "Messages", MessageCircle],
    ["/jobs", "Jobs & Internships", BriefcaseBusiness],
    ["/ai-assistant", "AI Career Assistant", Sparkles],
    ["/profile", "My Profile", UserRound]
  ];

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <span className="brand-mark">S</span>
          <span>
            SkillForge
            <span className="brand-ai"> AI</span>
          </span>
        </div>

        <div className="side-label">WORKSPACE</div>

        <nav>
          {links.map(([to, label, Icon]) => (
            <NavLink
              end
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User Details */}
        <div className="sidebar-bottom">

          <div className="mini-user">
            <div className="avatar">
              {user?.name?.[0]?.toUpperCase()}
            </div>

            <div>
              <b>{user?.name}</b>
              <small>{user?.role}</small>
            </div>
          </div>

          <button
            className="logout"
            onClick={() => {
              logout();
              navigate('/login');
            }}
          >
            <LogOut size={17} />
            Sign out
          </button>

        </div>
      </aside>

      {/* Main Content */}
      <main className="main-area">

        <header className="topbar">
          <div>
            <span className="eyebrow">CAREER COMMUNITY</span>
            <h2>Build your next opportunity.</h2>
          </div>

          <div className="top-user">
            <span className="online-dot" />
            {user?.name}
          </div>
        </header>

        {children}

      </main>
    </div>
  );
}

// Application Routes
export default function App() {
  return (
    <Routes>

      {/* Authentication */}
      <Route
        path="/login"
        element={<AuthPage mode="login" />}
      />

      <Route
        path="/register"
        element={<AuthPage mode="register" />}
      />

      {/* Dashboard */}
      <Route
        path="/"
        element={
          <Protected>
            <Shell>
              <Dashboard />
            </Shell>
          </Protected>
        }
      />

      {/* Network */}
      <Route
        path="/network"
        element={
          <Protected>
            <Shell>
              <Network />
            </Shell>
          </Protected>
        }
      />

      {/* Messages */}
      <Route
        path="/messages"
        element={
          <Protected>
            <Shell>
              <Messages />
            </Shell>
          </Protected>
        }
      />

      {/* Jobs */}
      <Route
        path="/jobs"
        element={
          <Protected>
            <Shell>
              <Jobs />
            </Shell>
          </Protected>
        }
      />

      {/* AI Career Assistant */}
      <Route
        path="/ai-assistant"
        element={
          <Protected>
            <Shell>
              <AICareerAssistant />
            </Shell>
          </Protected>
        }
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={
          <Protected>
            <Shell>
              <Profile />
            </Shell>
          </Protected>
        }
      />

      {/* Fallback */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}


