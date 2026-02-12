import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Mail, Lock, User, Eye, EyeOff, GraduationCap, Globe, TrendingUp, Shield, CheckCircle } from 'lucide-react';

export default function Auth() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') || 'login';
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate('/dashboard');
      }
    });
  }, [navigate]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        navigate('/dashboard');
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            },
          },
        });
        if (error) throw error;
        setMessage('Check your email for the confirmation link!');
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Panel - Visual/Info */}
        <div className="auth-visual">
          <div className="visual-content">
            <div className="visual-header">
              <GraduationCap size={56} />
              <h1 className="visual-title">QuickViza</h1>
              <p className="visual-subtitle">Your Gateway to Global Opportunities</p>
            </div>

            <div className="benefits-list">
              <div className="benefit-item">
                <div className="benefit-icon">
                  <Globe size={24} />
                </div>
                <div>
                  <h3>Global Reach</h3>
                  <p>Access opportunities from 50+ countries</p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-icon">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h3>Daily Updates</h3>
                  <p>New scholarships and jobs added every day</p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-icon">
                  <Shield size={24} />
                </div>
                <div>
                  <h3>Verified Listings</h3>
                  <p>All opportunities verified by our team</p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-icon">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h3>Easy Application</h3>
                  <p>Track all your applications in one place</p>
                </div>
              </div>
            </div>

            <div className="visual-stats">
              <div className="stat">
                <div className="stat-value">10K+</div>
                <div className="stat-label">Opportunities</div>
              </div>
              <div className="stat">
                <div className="stat-value">50+</div>
                <div className="stat-label">Countries</div>
              </div>
              <div className="stat">
                <div className="stat-value">5K+</div>
                <div className="stat-label">Success Stories</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="auth-form-panel">
          <div className="form-content">
            <div className="form-header">
              <h2>{mode === 'login' ? 'Welcome Back!' : 'Create Account'}</h2>
              <p>
                {mode === 'login'
                  ? 'Sign in to continue your journey to success'
                  : 'Join thousands of students and professionals'}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
                onClick={() => setMode('login')}
              >
                Sign In
              </button>
              <button
                className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
                onClick={() => setMode('signup')}
              >
                Sign Up
              </button>
            </div>

            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            {message && (
              <div className="alert alert-success">
                {message}
              </div>
            )}

            <form onSubmit={handleAuth} className="auth-form">
              {mode === 'signup' && (
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <div className="input-wrapper">
                    <User size={20} className="input-icon" />
                    <input
                      id="fullName"
                      type="text"
                      className="input"
                      placeholder="John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrapper">
                  <Mail size={20} className="input-icon" />
                  <input
                    id="email"
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrapper">
                  <Lock size={20} className="input-icon" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    className="input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-full"
                disabled={loading}
              >
                {loading ? (
                  <div className="spinner" />
                ) : (
                  mode === 'login' ? 'Sign In' : 'Create Account'
                )}
              </button>
            </form>

            <div className="auth-footer">
              {mode === 'login' ? (
                <p>
                  Don't have an account?{' '}
                  <button onClick={() => setMode('signup')} className="text-link">
                    Sign up for free
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button onClick={() => setMode('login')} className="text-link">
                    Sign in
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--background);
          padding: var(--spacing-xl);
          position: relative;
          overflow: hidden;
        }

        .auth-page::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(234, 179, 8, 0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .auth-page::after {
          content: '';
          position: absolute;
          bottom: -50%;
          left: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(249, 115, 22, 0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .auth-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-width: 1200px;
          width: 100%;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          z-index: 1;
        }

        /* Left Visual Panel */
        .auth-visual {
          background: var(--gradient-primary);
          padding: var(--spacing-2xl);
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .auth-visual::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)" /></svg>');
          opacity: 0.5;
        }

        .visual-content {
          position: relative;
          z-index: 1;
          color: white;
        }

        .visual-header {
          text-align: center;
          margin-bottom: var(--spacing-2xl);
        }

        .visual-header svg {
          margin: 0 auto var(--spacing-lg);
        }

        .visual-title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: var(--spacing-sm);
          color: white;
        }

        .visual-subtitle {
          font-size: 1.125rem;
          opacity: 0.95;
        }

        .benefits-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-2xl);
        }

        .benefit-item {
          display: flex;
          align-items: flex-start;
          gap: var(--spacing-md);
        }

        .benefit-icon {
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .benefit-item h3 {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: var(--spacing-xs);
          color: white;
        }

        .benefit-item p {
          opacity: 0.9;
          color: white;
          margin: 0;
        }

        .visual-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-lg);
          padding-top: var(--spacing-2xl);
          border-top: 1px solid rgba(255, 255, 255, 0.2);
        }

        .stat {
          text-align: center;
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 800;
          color: white;
          margin-bottom: var(--spacing-xs);
        }

        .stat-label {
          font-size: 0.875rem;
          opacity: 0.9;
          color: white;
        }

        /* Right Form Panel */
        .auth-form-panel {
          padding: var(--spacing-2xl);
          display: flex;
          align-items: center;
        }

        .form-content {
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
        }

        .form-header {
          margin-bottom: var(--spacing-2xl);
        }

        .form-header h2 {
          font-size: 2rem;
          margin-bottom: var(--spacing-sm);
          color: var(--text-primary);
        }

        .form-header p {
          color: var(--text-secondary);
          margin: 0;
        }

        .auth-tabs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-xl);
          padding: var(--spacing-xs);
          background: var(--surface-light);
          border-radius: var(--radius-lg);
        }

        .auth-tab {
          padding: var(--spacing-md);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          font-family: var(--font-primary);
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .auth-tab.active {
          background: var(--gradient-primary);
          color: white;
          box-shadow: var(--shadow-md);
        }

        .alert {
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          margin-bottom: var(--spacing-lg);
          font-size: 0.875rem;
        }

        .alert-error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid var(--error);
          color: var(--error);
        }

        .alert-success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid var(--success);
          color: var(--success);
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .form-group label {
          color: var(--text-primary);
          font-weight: 600;
          font-size: 0.9375rem;
        }

        .input-wrapper {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }

        .input-wrapper .input {
          padding-left: 3rem;
          height: 54px;
          font-size: 1rem;
        }

        .password-toggle {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          transition: color 0.3s ease;
        }

        .password-toggle:hover {
          color: var(--primary);
        }

        .auth-footer {
          margin-top: var(--spacing-xl);
          text-align: center;
          color: var(--text-secondary);
        }

        .text-link {
          background: none;
          border: none;
          color: var(--primary-light);
          font-family: var(--font-primary);
          font-size: inherit;
          font-weight: 600;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .text-link:hover {
          color: var(--primary);
          text-decoration: underline;
        }

        .w-full {
          width: 100%;
        }

        /* Responsive */
        @media (max-width: 968px) {
          .auth-container {
            grid-template-columns: 1fr;
          }

          .auth-visual {
            display: none;
          }

          .form-content {
            max-width: 100%;
          }
        }

        @media (max-width: 640px) {
          .auth-page {
            padding: var(--spacing-md);
          }

          .auth-form-panel {
            padding: var(--spacing-lg);
          }

          .form-header h2 {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </div>
  );
}
