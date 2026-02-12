import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, BookmarkIcon, LayoutDashboard, GraduationCap, Briefcase } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchProfile(session.user.id);
            }
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchProfile(session.user.id);
            } else {
                setProfile(null);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async (userId) => {
        const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();
        setProfile(data);
    };

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="logo">
                        <GraduationCap size={32} />
                        <span className="logo-text">QuickViza</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="nav-links desktop">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/scholarships" className="nav-link">Scholarships</Link>
                        <Link to="/jobs" className="nav-link">Jobs</Link>
                        {user && (
                            <Link to="/dashboard" className="nav-link">
                                <LayoutDashboard size={18} />
                                Dashboard
                            </Link>
                        )}
                        {profile?.is_admin && (
                            <Link to="/admin" className="nav-link admin-link">
                                Admin Panel
                            </Link>
                        )}
                    </div>

                    {/* Auth Buttons */}
                    <div className="nav-actions desktop">
                        {user ? (
                            <div className="user-menu">
                                <button className="btn btn-secondary btn-sm">
                                    <User size={18} />
                                    {profile?.full_name || user.email}
                                </button>
                                <div className="user-dropdown">
                                    <Link to="/dashboard" className="dropdown-item">
                                        <LayoutDashboard size={16} />
                                        Dashboard
                                    </Link>
                                    <Link to="/dashboard?tab=saved" className="dropdown-item">
                                        <BookmarkIcon size={16} />
                                        Saved Items
                                    </Link>
                                    <button onClick={handleSignOut} className="dropdown-item">
                                        <LogOut size={16} />
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <Link to="/auth?mode=login" className="btn btn-secondary btn-sm">
                                    Login
                                </Link>
                                <Link to="/auth?mode=signup" className="btn btn-primary btn-sm">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="mobile-menu">
                        <Link to="/" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                            Home
                        </Link>
                        <Link to="/scholarships" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                            Scholarships
                        </Link>
                        <Link to="/jobs" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                            Jobs
                        </Link>
                        {user && (
                            <>
                                <Link to="/dashboard" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                                    Dashboard
                                </Link>
                                {profile?.is_admin && (
                                    <Link to="/admin" className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                                        Admin Panel
                                    </Link>
                                )}
                                <button onClick={handleSignOut} className="btn btn-secondary w-full">
                                    Sign Out
                                </button>
                            </>
                        )}
                        {!user && (
                            <div className="mobile-auth-buttons">
                                <Link to="/auth?mode=login" className="btn btn-secondary w-full">
                                    Login
                                </Link>
                                <Link to="/auth?mode=signup" className="btn btn-primary w-full">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(15, 11, 26, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          padding: 1rem 0;
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--spacing-lg);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          color: var(--text-primary);
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .logo:hover {
          color: var(--primary-light);
        }

        .logo-text {
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: var(--spacing-lg);
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          color: var(--text-secondary);
          font-weight: 500;
          transition: color 0.3s ease;
          text-decoration: none;
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .admin-link {
          color: var(--accent);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .user-menu {
          position: relative;
        }

        .user-menu:hover .user-dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .user-dropdown {
          position: absolute;
          top: calc(100% + 0.5rem);
          right: 0;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          min-width: 200px;
          padding: var(--spacing-sm);
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all 0.3s ease;
          box-shadow: var(--shadow-lg);
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          width: 100%;
          padding: var(--spacing-sm) var(--spacing-md);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          font-family: var(--font-primary);
          font-size: 0.875rem;
          text-align: left;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dropdown-item:hover {
          background: var(--surface-light);
          color: var(--text-primary);
        }

        .mobile-menu-btn {
          display: none;
          align-items: center;
          justify-content: center;
          background: var(--surface-light);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: var(--spacing-sm);
          color: var(--text-primary);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .mobile-menu-btn:hover {
          background: var(--surface);
          border-color: var(--primary);
        }

        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: var(--spacing-sm);
          margin-top: var(--spacing-lg);
          padding-top: var(--spacing-lg);
          border-top: 1px solid var(--border);
        }

        .mobile-nav-link {
          padding: var(--spacing-md);
          color: var(--text-secondary);
          font-weight: 500;
          text-decoration: none;
          border-radius: var(--radius-md);
          transition: all 0.3s ease;
        }

        .mobile-nav-link:hover {
          background: var(--surface-light);
          color: var(--text-primary);
        }

        .mobile-auth-buttons {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
          margin-top: var(--spacing-md);
        }

        .w-full {
          width: 100%;
        }

        .desktop {
          display: flex;
        }

        @media (max-width: 768px) {
          .desktop {
            display: none;
          }

          .mobile-menu-btn {
            display: flex;
          }

          .mobile-menu {
            display: flex;
          }
        }
      `}</style>
        </nav>
    );
}
