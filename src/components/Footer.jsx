import { Link } from 'react-router-dom';
import { GraduationCap, Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <div className="footer-logo">
                            <GraduationCap size={32} />
                            <span className="logo-text">QuickViza</span>
                        </div>
                        <p className="footer-description">
                            Your gateway to international scholarships and global career opportunities.
                            We help students and professionals achieve their dreams abroad.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link" aria-label="Facebook">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="LinkedIn">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="YouTube">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/scholarships">Scholarships</Link></li>
                            <li><Link to="/jobs">Jobs Abroad</Link></li>
                            <li><Link to="/dashboard">Dashboard</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/blog">Blog</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Resources</h4>
                        <ul className="footer-links">
                            <li><Link to="/how-it-works">How It Works</Link></li>
                            <li><Link to="/success-stories">Success Stories</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                            <li><Link to="/terms">Terms of Service</Link></li>
                            <li><Link to="/privacy">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Contact Us</h4>
                        <ul className="footer-contact">
                            <li>
                                <Mail size={18} />
                                <a href="mailto:info@quickviza.online">info@quickviza.online</a>
                            </li>
                            <li>
                                <Phone size={18} />
                                <a href="tel:+1234567890">+1 (234) 567-890</a>
                            </li>
                            <li>
                                <MapPin size={18} />
                                <span>Global Headquarters</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} QuickViza. All rights reserved.</p>
                    <p className="footer-tagline">Empowering dreams, connecting futures.</p>
                </div>
            </div>

            <style>{`
        .footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
          margin-top: var(--spacing-2xl);
          padding: var(--spacing-2xl) 0 var(--spacing-xl);
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-2xl);
          margin-bottom: var(--spacing-2xl);
        }

        .footer-section h4 {
          margin-bottom: var(--spacing-md);
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          color: var(--text-primary);
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: var(--spacing-md);
        }

        .footer-description {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: var(--spacing-lg);
        }

        .social-links {
          display: flex;
          gap: var(--spacing-md);
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: var(--surface-light);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
          transform: translateY(-2px);
        }

        .footer-title {
          color: var(--text-primary);
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: var(--spacing-md);
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .footer-links a {
          color: var(--text-secondary);
          transition: color 0.3s ease;
        }

        .footer-links a:hover {
          color: var(--primary-light);
        }

        .footer-contact {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .footer-contact li {
          display: flex;
          align-items: flex-start;
          gap: var(--spacing-sm);
          color: var(--text-secondary);
        }

        .footer-contact a {
          color: var(--text-secondary);
          transition: color 0.3s ease;
        }

        .footer-contact a:hover {
          color: var(--primary-light);
        }

        .footer-bottom {
          text-align: center;
          padding-top: var(--spacing-xl);
          border-top: 1px solid var(--border);
          color: var(--text-muted);
        }

        .footer-tagline {
          margin-top: var(--spacing-sm);
          font-style: italic;
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: var(--spacing-xl);
          }
        }
      `}</style>
        </footer>
    );
}
