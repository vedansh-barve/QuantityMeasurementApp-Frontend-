import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({ convert: '—', compare: '—', arithmetic: '—' });

  // Load user from localStorage (matches how LoginPage saves the token)
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Decode JWT payload to get user info (no library needed)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setProfile({ name: payload.name || payload.sub || '' });
    } catch {
      setProfile({ name: '' });
    }
  }, [navigate]);

  // Load dummy stats
  useEffect(() => {
    setStats({ convert: 5, compare: 2, arithmetic: 10 });
  }, []);

   // ✅ This line was missing
  const firstName = profile?.name?.split(' ')[0] || '';

  return (
    <>
      <Navbar />
      <main className="dashboard-page">
        <div className="dash-header">
          <h1>Welcome Back{firstName ? `, ${firstName}` : ''}!</h1>
          <p>Here's a snapshot of your measurement activity.</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ color: '#3B82F6', background: '#DBEAFE' }}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polyline points="16 3 20 7 16 11" />
                <line x1="4" y1="7" x2="20" y2="7" />
                <polyline points="8 21 4 17 8 13" />
                <line x1="20" y1="17" x2="4" y2="17" />
              </svg>
            </div>
            <div className="stat-info">
              <p className="stat-label">Total Conversions</p>
              <h2 className="stat-value">{stats.convert}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ color: '#F59E0B', background: '#FEF3C7' }}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </div>
            <div className="stat-info">
              <p className="stat-label">Total Comparisons</p>
              <h2 className="stat-value">{stats.compare}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ color: '#10B981', background: '#D1FAE5' }}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </div>
            <div className="stat-info">
              <p className="stat-label">Total Arithmetic</p>
              <h2 className="stat-value">{stats.arithmetic}</h2>
            </div>
          </div>
        </div>

        <h2 className="dash-section-title">Quick Actions</h2>
        <div className="quick-actions-grid">
          <div className="qa-card">
            <div className="qa-icon" style={{ background: '#DBEAFE', color: '#3B82F6' }}>
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <h3>Measurement Calculator</h3>
            <p>Compare, convert, and perform arithmetic on lengths, weights, temperatures, and volumes.</p>
            <button className="btn-qa btn-qa-primary" onClick={() => navigate('/measure')}>
              Open Calculator
            </button>
          </div>

          <div className="qa-card">
            <div className="qa-icon" style={{ background: '#FEF3C7', color: '#F59E0B' }}>
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <h3>Measurement History</h3>
            <p>Review all past calculations. Filter by operation type or measurement category.</p>
            <button className="btn-qa btn-qa-outline" onClick={() => navigate('/history')}>
              View History
            </button>
          </div>

          <div className="qa-card">
            <div className="qa-icon" style={{ background: '#EDE9FE', color: '#7C3AED' }}>
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <h3>Your Profile</h3>
            <p>Update your display name and change your password to keep your account secure.</p>
            <button className="btn-qa btn-qa-outline" onClick={() => navigate('/profile')}>
              Go to Profile
            </button>
          </div>
        </div>
      </main>
    </>
  );
}