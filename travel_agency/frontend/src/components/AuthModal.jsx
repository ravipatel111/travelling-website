import React, { useState, useEffect, useContext } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { AuthContext } from '../context/AuthContext';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose, defaultIsLogin = true }) => {
  const [isLogin, setIsLogin]     = useState(defaultIsLogin);
  const [name, setName]           = useState('');
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [showPass, setShowPass]   = useState(false);
  const [error, setError]         = useState('');
  const [loading, setLoading]     = useState(false);
  const { login, API }            = useContext(AuthContext);

  useEffect(() => {
    if (isOpen) {
      setIsLogin(defaultIsLogin);
      setError(''); setName(''); setEmail(''); setPassword(''); setShowPass(false);
    }
  }, [isOpen, defaultIsLogin]);

  // Prevent body scroll when modal open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const url  = isLogin ? `${API}/api/auth/login` : `${API}/api/auth/register`;
    const body = isLogin ? { email, password } : { name, email, password };
    try {
      const res  = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.errors?.[0]?.msg || data.msg || 'Something went wrong';
        throw new Error(msg);
      }
      login(data.user, data.token);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setError(''); setLoading(true);
    try {
      const res  = await fetch(`${API}/api/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || 'Google sign in failed');
      login(data.user, data.token);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <div className="modal-header">
          <div className="modal-logo">Jadoo.</div>
          <h2>{isLogin ? 'Welcome back!' : 'Join Jadoo'}</h2>
          <p>{isLogin ? 'Sign in to your account' : 'Create your free account today'}</p>
        </div>

        {error && (
          <div className="modal-error" role="alert">
            <span>⚠</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          {!isLogin && (
            <div className="field-group">
              <label htmlFor="modal-name">Full Name</label>
              <input
                id="modal-name" type="text" placeholder="Your full name"
                value={name} onChange={e => setName(e.target.value)}
                required autoComplete="name"
              />
            </div>
          )}

          <div className="field-group">
            <label htmlFor="modal-email">Email Address</label>
            <input
              id="modal-email" type="email" placeholder="you@example.com"
              value={email} onChange={e => setEmail(e.target.value)}
              required autoComplete="email"
            />
          </div>

          <div className="field-group">
            <div className="label-row">
              <label htmlFor="modal-pass">Password</label>
              {isLogin && <button type="button" className="forgot-link">Forgot password?</button>}
            </div>
            <div className="pass-wrap">
              <input
                id="modal-pass"
                type={showPass ? 'text' : 'password'}
                placeholder="Min. 6 characters"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required minLength={6}
                autoComplete={isLogin ? 'current-password' : 'new-password'}
              />
              <button
                type="button" className="show-pass"
                onClick={() => setShowPass(v => !v)}
                aria-label={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary modal-submit"
            disabled={loading}
          >
            {loading ? (
              <span className="btn-spinner" />
            ) : (
              isLogin ? 'Sign In →' : 'Create Account →'
            )}
          </button>
        </form>

        <div className="modal-divider"><span>or continue with</span></div>

        <div className="oauth-area">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google sign in failed. Please try again.')}
            width="100%"
            theme="outline"
            shape="rectangular"
            size="large"
            text={isLogin ? 'signin_with' : 'signup_with'}
          />
        </div>

        <p className="modal-switch">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => { setIsLogin(v => !v); setError(''); }}
          >
            {isLogin ? 'Sign up free' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
