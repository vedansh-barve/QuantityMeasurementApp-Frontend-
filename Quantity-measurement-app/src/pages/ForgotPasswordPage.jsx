import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthBrand from '../components/AuthBrand';
import PasswordInput from '../components/PasswordInput';
// import { forgotPassword } from '../api/client';
import { useToast } from '../context/ToastContext';

const PASSWORD_PATTERN = /^(?=.*[A-Z])(?=.*[@#$%^&*()+\-=])(?=.*[0-9]).{8,}$/;

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  function handleNext() {
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      toast.show('Please enter a valid email address.', 'error');
      return;
    }
    setStep(2);
  }

  async function handleSubmit() {
    if (!password) { toast.show('Please enter a new password.', 'error'); return; }
    if (!PASSWORD_PATTERN.test(password)) {
      toast.show('Password must be 8+ chars with 1 uppercase, 1 number, 1 special character.', 'error');
      return;
    }
    if (password !== confirm) { toast.show('Passwords do not match.', 'error'); return; }
    setLoading(true);
    try {
      // await forgotPassword(email, password);
      toast.show('Password reset successfully! Please login.', 'success');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      toast.show(err.message, 'error');
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <AuthBrand />
        <div className="auth-form-panel" style={{ justifyContent: 'center' }}>
          {step === 1 ? (
            <div className="fp-step">
              <div className="fp-icon">
                <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <div className="fp-heading">Forgot Password?</div>
              <p className="fp-desc">Enter your registered email address and we'll let you set a new password.</p>
              <div>
                <label className="field-label" htmlFor="fp-email">Email Address</label>
                <input
                  className="field-input"
                  type="email"
                  id="fp-email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleNext()}
                  required
                />
              </div>
              <button className="btn-auth" onClick={handleNext}>Continue</button>
              <p className="auth-footer" style={{ marginTop: '.25rem' }}>
                Remember your password? <Link to="/login">Login</Link>
              </p>
            </div>
          ) : (
            <div className="fp-step">
              <div className="fp-icon" style={{ background: '#D1FAE5', color: '#059669' }}>
                <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="fp-heading">Set New Password</div>
              <p className="fp-desc">
                Setting a new password for <span className="fp-email-highlight">{email}</span>.
              </p>
              <span className="fp-back" onClick={() => setStep(1)}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                Use a different email
              </span>
              <div>
                <label className="field-label">New Password</label>
                <PasswordInput value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" />
                <div style={{ fontSize: '.75rem', color: 'var(--text-muted)', marginTop: '.3rem' }}>
                  Min. 8 characters — 1 uppercase, 1 number, 1 special character
                </div>
              </div>
              <div>
                <label className="field-label">Confirm New Password</label>
                <PasswordInput value={confirm} onChange={e => setConfirm(e.target.value)} autoComplete="new-password" />
              </div>
              <button className="btn-auth" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Resetting…' : 'Reset Password'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
