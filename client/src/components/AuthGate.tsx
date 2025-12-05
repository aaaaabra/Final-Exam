import { useState } from 'react';
import type { FormEvent } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';

type Mode = 'login' | 'register';

const AuthGate = () => {
  const { login, register, googleLogin } = useAuth();
  const [mode, setMode] = useState<Mode>('login');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    favoriteSport: 'basketball',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    try {
      if (mode === 'login') {
        await login({ email: form.email, password: form.password });
        setMessage('Welcome back!');
      } else {
        await register(form);
        setMessage('Account created!');
      }
      setStatus('success');
    } catch (error: any) {
      setStatus('error');
      setMessage(error?.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <section className="glass" style={{ padding: '2rem', marginTop: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <p className="pill">Secure Access</p>
          <h2 style={{ marginBottom: '0.5rem' }}>
            {mode === 'login' ? 'Return to the Arena' : 'Draft a New Teammate'}
          </h2>
          <p className="subtitle" style={{ maxWidth: 420 }}>
            Authenticate with your playbook account or tap Google SSO to start organizing sports tasks
            in seconds.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className="pill"
            style={{ background: mode === 'login' ? 'rgba(29, 209, 161, 0.2)' : undefined }}
            onClick={() => setMode('login')}
            type="button"
          >
            Login
          </button>
          <button
            className="pill"
            style={{ background: mode === 'register' ? 'rgba(29, 209, 161, 0.2)' : undefined }}
            onClick={() => setMode('register')}
            type="button"
          >
            Register
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid" style={{ marginTop: '1.5rem' }}>
        {mode === 'register' && (
          <input
            className="input"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
        )}
        <input
          className="input"
          placeholder="Email address"
          type="email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          required
        />
        <input
          className="input"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          required
          minLength={6}
        />
        {mode === 'register' && (
          <select
            className="input"
            value={form.favoriteSport}
            onChange={(e) => setForm((prev) => ({ ...prev, favoriteSport: e.target.value }))}
          >
            <option value="basketball">Basketball</option>
            <option value="soccer">Soccer</option>
            <option value="tennis">Tennis</option>
            <option value="volleyball">Volleyball</option>
          </select>
        )}
        <button className="cta" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Processing...' : mode === 'login' ? 'Sign in' : 'Create account'}
        </button>
        <div>
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              if (credentialResponse.credential) {
                googleLogin(credentialResponse.credential).catch(() => {
                  setStatus('error');
                  setMessage('Google login failed');
                });
              }
            }}
            onError={() => {
              setStatus('error');
              setMessage('Google login failed');
            }}
            width="100%"
          />
        </div>
      </form>
      {message && (
        <p style={{ marginTop: '1rem', color: status === 'error' ? '#ff6b6b' : '#1dd1a1' }}>{message}</p>
      )}
    </section>
  );
};

export default AuthGate;


