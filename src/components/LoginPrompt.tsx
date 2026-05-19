import React, { useState } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import '../styles/LoginPrompt.css';

interface Props {
  onClose: () => void;
}

const LoginPrompt: React.FC<Props> = ({ onClose }) => {
  const { login } = useProfile();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Both fields are required.');
      return;
    }

    // Password validation (required for both login and registration)
    if (password.length < 12) {
      setError('Password must be at least 12 characters.');
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError('Password must contain at least one uppercase letter.');
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError('Password must contain at least one lowercase letter.');
      return;
    }
    if (!/[0-9]/.test(password)) {
      setError('Password must contain at least one digit.');
      return;
    }
    if (!/[!@#$%^&*()\-_=+[{\]}\\|;:'",<.>/?`~]/.test(password)) {
      setError('Password must contain at least one special character.');
      return;
    }

    setLoading(true);
    try {
      await login(username.trim(), password);
      onClose();
    } catch (err: any) {
      // If registering and the error is "Invalid password", it's an existing account – let user know.
      // Otherwise, show the error.
      const msg = err.message || (isRegistering ? 'Registration failed.' : 'Login failed.');
      if (isRegistering && msg.includes('Invalid password')) {
        setError('An account with that username already exists. Please log in instead.');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content login-modal">
        <h2>{isRegistering ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="login-subtitle">
          {isRegistering
            ? 'Choose a username and a strong password.'
            : 'Log in to continue your learning journey.'}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoFocus
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {error && <p className="error-message">{error}</p>}

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Please wait…' : isRegistering ? 'Register' : 'Login'}
            </button>
          </div>
        </form>

        <div className="login-toggle">
          {isRegistering ? (
            <p>
              Already have an account?{' '}
              <button type="button" className="link-btn" onClick={() => setIsRegistering(false)}>
                Log in
              </button>
            </p>
          ) : (
            <p>
              New here?{' '}
              <button type="button" className="link-btn" onClick={() => setIsRegistering(true)}>
                Create an account
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPrompt;