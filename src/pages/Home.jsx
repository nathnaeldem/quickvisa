import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, GraduationCap, Briefcase, Globe, TrendingUp, Users, Award, ArrowRight, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Home() {
  const [scholarships, setScholarships] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('scholarships');

  useEffect(() => {
    fetchLatestItems();
  }, []);

  const fetchLatestItems = async () => {
    const { data: scholarshipsData } = await supabase
      .from('scholarships')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(3);

    const { data: jobsData } = await supabase
      .from('jobs')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(3);

    setScholarships(scholarshipsData || []);
    setJobs(jobsData || []);
  };

  const handleSearch = () => {
    const url = searchType === 'scholarships'
      ? `/scholarships?q=${searchQuery}`
      : `/jobs?q=${searchQuery}`;
    window.location.href = url;
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Your Gateway to Global Opportunities</span>
            </div>
            <h1 className="hero-title">
              Find <span className="text-gradient">Scholarships</span> &<br />
              <span className="text-gradient">Jobs Abroad</span>
            </h1>
            <p className="hero-description">
              Discover thousands of scholarships and international job opportunities.
              Start your journey to a brighter future today.
            </p>

            {/* Search Bar */}
            <div className="search-container">
              <div className="search-tabs">
                <button
                  className={`search-tab ${searchType === 'scholarships' ? 'active' : ''}`}
                  onClick={() => setSearchType('scholarships')}
                >
                  <GraduationCap size={20} />
                  Scholarships
                </button>
                <button
                  className={`search-tab ${searchType === 'jobs' ? 'active' : ''}`}
                  onClick={() => setSearchType('jobs')}
                >
                  <Briefcase size={20} />
                  Jobs
                </button>
              </div>
              <div className="search-bar">
                <Search size={20} className="search-icon" />
                <input
                  type="text"
                  className="search-input"
                  placeholder={`Search for ${searchType}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button className="btn btn-primary" onClick={handleSearch}>
                  Search
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hero-cta">
              <Link to="/scholarships" className="btn btn-primary btn-lg">
                <GraduationCap size={20} />
                Browse Scholarships
              </Link>
              <Link to="/jobs" className="btn btn-outline btn-lg">
                <Briefcase size={20} />
                Explore Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">
                <Globe />
              </div>
              <h3>Global Network</h3>
              <p>Access opportunities from over 50 countries worldwide</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <TrendingUp />
              </div>
              <h3>Updated Daily</h3>
              <p>New scholarships and job postings added every day</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Users />
              </div>
              <h3>Expert Support</h3>
              <p>Guidance from experienced advisors throughout your journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Scholarships */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Latest Scholarships</h2>
              <p className="section-subtitle">Discover new opportunities to fund your education</p>
            </div>
            <Link to="/scholarships" className="btn btn-secondary">
              View All
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-3">
            {scholarships.map((scholarship) => (
              <Link
                key={scholarship.id}
                to={`/scholarship/${scholarship.id}`}
                className="opportunity-card"
              >
                {scholarship.image_url && (
                  <div className="card-image">
                    <img src={scholarship.image_url} alt={scholarship.title} />
                  </div>
                )}
                <div className="card-content">
                  <div className="card-badges">
                    <span className="badge badge-primary">{scholarship.country}</span>
                    <span className="badge">{scholarship.level}</span>
                  </div>
                  <h3 className="card-title">{scholarship.title}</h3>
                  <p className="card-description line-clamp-2">{scholarship.description}</p>
                  <div className="card-footer">
                    <div className="card-meta">
                      <Award size={16} />
                      <span>{scholarship.amount}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Jobs */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Latest Jobs Abroad</h2>
              <p className="section-subtitle">Start your international career today</p>
            </div>
            <Link to="/jobs" className="btn btn-secondary">
              View All
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-3">
            {jobs.map((job) => (
              <Link
                key={job.id}
                to={`/job/${job.id}`}
                className="opportunity-card"
              >
                <div className="card-content">
                  <div className="card-badges">
                    <span className="badge badge-primary">{job.country}</span>
                    <span className="badge">{job.category}</span>
                  </div>
                  <h3 className="card-title">{job.title}</h3>
                  <p className="card-company">{job.company}</p>
                  <p className="card-description line-clamp-2">{job.description}</p>
                  <div className="card-footer">
                    <div className="card-meta">
                      <Briefcase size={16} />
                      <span>{job.salary_range}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Start Your Journey?</h2>
            <p>Join thousands of students and professionals who found their dream opportunities through QuickViza.</p>
            <Link to="/auth?mode=signup" className="btn btn-primary btn-lg">
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .home-page {
          min-height: 100vh;
        }

        .hero {
          position: relative;
          padding: 6rem 0 8rem;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, rgba(234, 179, 8, 0.2) 0%, transparent 50%),
                      radial-gradient(circle at bottom left, rgba(249, 115, 22, 0.2) 0%, transparent 50%);
          pointer-events: none;
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-sm);
          padding: var(--spacing-sm) var(--spacing-lg);
          background: rgba(234, 179, 8, 0.1);
          border: 1px solid rgba(234, 179, 8, 0.3);
          border-radius: var(--radius-full);
          color: var(--primary-light);
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: var(--spacing-xl);
          animation: fadeIn 0.6s ease-out;
        }

        .hero-title {
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: var(--spacing-lg);
          animation: fadeIn 0.8s ease-out;
        }

        .hero-description {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: var(--spacing-2xl);
          animation: fadeIn 1s ease-out;
        }

        .search-container {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
          padding: var(--spacing-md);
          margin-bottom: var(--spacing-2xl);
          animation: fadeIn 1.2s ease-out;
        }

        .search-tabs {
          display: flex;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-md);
        }

        .search-tab {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-sm);
          padding: var(--spacing-md);
          background: transparent;
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          color: var(--text-secondary);
          font-family: var(--font-primary);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .search-tab.active {
          background: var(--gradient-primary);
          border-color: var(--primary);
          color: white;
        }

        .search-bar {
          display: flex;
          gap: var(--spacing-sm);
          align-items: center;
          background: var(--surface-light);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: var(--spacing-sm);
        }

        .search-icon {
          color: var(--text-muted);
          margin-left: var(--spacing-md);
        }

        .search-input {
          flex: 1;
          background: transparent;
          border: none;
          color: var(--text-primary);
          font-size: 1rem;
          outline: none;
        }

        .hero-cta {
          display: flex;
          gap: var(--spacing-md);
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeIn 1.4s ease-out;
        }

        .features {
          padding: var(--spacing-2xl) 0;
        }

        .feature-card {
          text-align: center;
          padding: var(--spacing-xl);
        }

        .feature-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          background: var(--gradient-primary);
          border-radius: var(--radius-xl);
          color: white;
          margin-bottom: var(--spacing-lg);
        }

        .feature-icon svg {
          width: 36px;
          height: 36px;
        }

        .section {
          padding: var(--spacing-2xl) 0;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-2xl);
          flex-wrap: wrap;
          gap: var(--spacing-lg);
        }

        .section-subtitle {
          color: var(--text-secondary);
          margin-top: var(--spacing-sm);
        }

        .opportunity-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
          overflow: hidden;
          transition: all 0.3s ease;
          text-decoration: none;
          display: block;
        }

        .opportunity-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--primary);
        }

        .card-image {
          width: 100%;
          height: 200px;
          overflow: hidden;
        }

        .card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .opportunity-card:hover .card-image img {
          transform: scale(1.05);
        }

        .card-content {
          padding: var(--spacing-xl);
        }

        .card-badges {
          display: flex;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-md);
          flex-wrap: wrap;
        }

        .card-title {
          font-size: 1.25rem;
          color: var(--text-primary);
          margin-bottom: var(--spacing-sm);
        }

        .card-company {
          color: var(--primary-light);
          font-weight: 600;
          margin-bottom: var(--spacing-sm);
        }

        .card-description {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: var(--spacing-md);
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--border);
        }

        .card-meta {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .cta-section {
          padding: var(--spacing-2xl) 0;
        }

        .cta-card {
          background: var(--gradient-primary);
          border-radius: var(--radius-xl);
          padding: var(--spacing-2xl);
          text-align: center;
          color: white;
        }

        .cta-card h2 {
          font-size: 2.5rem;
          margin-bottom: var(--spacing-md);
        }

        .cta-card p {
          font-size: 1.125rem;
          margin-bottom: var(--spacing-xl);
          color: rgba(255, 255, 255, 0.9);
        }

        @media (max-width: 768px) {
          .hero {
            padding: 4rem 0 6rem;
          }

          .search-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .hero-cta {
            flex-direction: column;
          }

          .section-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
