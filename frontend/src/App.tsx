import { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from './firebase';
import './index.css';
import type { Report } from './types';

// Simple Router since we aren't using react-router-dom to save complexity for now, or just state based navigation
// Actually, let's build a single page app experience with conditional rendering for simplicity and speed.

// Components (Inline for now to ensure file creation success, will split if needed)

const Login = () => {
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed", error);
      alert("Login failed. Check console for details.");
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '20px', background: 'linear-gradient(to right, #10B981, #3B82F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        EcoWaste
      </h1>
      <div className="glass-panel" style={{ padding: '40px', width: '300px' }}>
        <h2 style={{ marginBottom: '20px' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>Sign in to continue</p>
        <button className="btn btn-primary" onClick={handleGoogleLogin} style={{ width: '100%' }}>
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

const Navbar = ({ setPage, user }: { setPage: (page: string) => void, user: User | null }) => (
  <nav className="glass-panel" style={{ margin: '20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <h1 style={{ margin: 0, fontSize: '1.5rem', background: 'linear-gradient(to right, #10B981, #3B82F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
      EcoWaste
    </h1>
    <div style={{ gap: '10px', display: 'flex', alignItems: 'center' }}>
      <button className="btn" style={{ background: 'transparent', color: 'var(--text-secondary)' }} onClick={() => setPage('home')}>Home</button>
      <button className="btn" style={{ background: 'transparent', color: 'var(--text-secondary)' }} onClick={() => setPage('dashboard')}>Dashboard</button>
      <button className="btn btn-primary" onClick={() => setPage('report')}>Report Waste</button>
      {user && (
        <div style={{ marginLeft: '10px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <img src={user.photoURL || 'https://via.placeholder.com/30'} alt="User" style={{ width: '30px', height: '30px', borderRadius: '50%' }} />
          <button className="btn" style={{ fontSize: '0.8rem', padding: '5px 10px', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }} onClick={() => signOut(auth)}>Logout</button>
        </div>
      )}
    </div>
  </nav>
);

const Home = ({ setPage }: { setPage: (page: string) => void }) => (
  <div className="animate-fade-in" style={{ textAlign: 'center', padding: '60px 20px' }}>
    <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
      Revolutionizing <span style={{ color: 'var(--primary)' }}>Waste Management</span>
    </h1>
    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 40px' }}>
      Join our community-driven platform to report, track, and manage waste disposal for a cleaner, greener earth.
    </p>
    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
      <button className="btn btn-primary" onClick={() => setPage('report')}>Start Reporting</button>
      <button className="btn glass-panel" onClick={() => setPage('dashboard')}>View Dashboard</button>
    </div>
  </div>
);

const ReportForm = ({ onSubmit }: { onSubmit: () => void }) => {
  const [formData, setFormData] = useState({
    location: '',
    waste_type: 'General',
    description: '',
    image_url: 'https://via.placeholder.com/150' // Placeholder for now
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert('Report submitted successfully!');
        onSubmit();
      }
    } catch (err) {
      console.error(err);
      alert('Failed to submit report');
    }
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ marginTop: 0 }}>Report Waste</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Location</label>
          <input type="text" placeholder="e.g., Central Park, North Entrance" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Waste Type</label>
          <select value={formData.waste_type} onChange={e => setFormData({ ...formData, waste_type: e.target.value })}>
            <option>General</option>
            <option>Plastic</option>
            <option>Organic</option>
            <option>Hazardous</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Description</label>
          <textarea rows={4} placeholder="Describe the waste situation..." value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
        </div>
        <button type="submit" className="btn btn-primary">Submit Report</button>
      </form>
    </div>
  );
};

const Dashboard = () => {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/reports')
      .then(res => res.json())
      .then(data => setReports(data.data || []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '20px' }}>Community Reports</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {reports.map(report => (
          <div key={report.id} className="glass-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{
                padding: '4px 8px',
                borderRadius: '4px',
                background: report.status === 'pending' ? 'rgba(234, 179, 8, 0.2)' : 'rgba(34, 197, 94, 0.2)',
                color: report.status === 'pending' ? '#fbbf24' : '#4ade80',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                textTransform: 'uppercase'
              }}>
                {report.status}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{new Date(report.created_at).toLocaleDateString()}</span>
            </div>
            <h3 style={{ margin: '0 0 10px' }}>{report.waste_type} Waste</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>{report.location}</p>
            <p style={{ fontSize: '0.9rem' }}>{report.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="container">
      <Navbar setPage={setPage} user={user} />
      {page === 'home' && <Home setPage={setPage} />}
      {page === 'report' && <ReportForm onSubmit={() => setPage('dashboard')} />}
      {page === 'dashboard' && <Dashboard />}
    </div>
  );
}

export default App;
