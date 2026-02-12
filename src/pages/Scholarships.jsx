import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, GraduationCap, MapPin, Calendar, Award, BookmarkIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { format } from 'date-fns';

export default function Scholarships() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [scholarships, setScholarships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [selectedCountry, setSelectedCountry] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('');
    const [savedItems, setSavedItems] = useState(new Set());
    const [user, setUser] = useState(null);

    const countries = ['USA', 'UK', 'Canada', 'Germany', 'Australia', 'France', 'Netherlands', 'Sweden'];
    const levels = ['Undergraduate', 'Graduate', 'PhD', 'Research'];

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchSavedItems(session.user.id);
            }
        });

        fetchScholarships();
    }, [selectedCountry, selectedLevel]);

    const fetchScholarships = async () => {
        setLoading(true);
        let query = supabase
            .from('scholarships')
            .select('*')
            .eq('is_active', true)
            .order('deadline', { ascending: true });

        if (selectedCountry) {
            query = query.eq('country', selectedCountry);
        }

        if (selectedLevel) {
            query = query.eq('level', selectedLevel);
        }

        const { data, error } = await query;

        if (!error && data) {
            let filtered = data;
            if (searchQuery) {
                filtered = data.filter(s =>
                    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    s.description.toLowerCase().includes(searchQuery.toLowerCase())
                );
            }
            setScholarships(filtered);
        }

        setLoading(false);
    };

    const fetchSavedItems = async (userId) => {
        const { data } = await supabase
            .from('saved_items')
            .select('item_id')
            .eq('user_id', userId)
            .eq('item_type', 'scholarship');

        if (data) {
            setSavedItems(new Set(data.map(item => item.item_id)));
        }
    };

    const toggleSave = async (scholarshipId) => {
        if (!user) {
            window.location.href = '/auth?mode=login';
            return;
        }

        if (savedItems.has(scholarshipId)) {
            await supabase
                .from('saved_items')
                .delete()
                .eq('user_id', user.id)
                .eq('item_id', scholarshipId)
                .eq('item_type', 'scholarship');

            setSavedItems(prev => {
                const newSet = new Set(prev);
                newSet.delete(scholarshipId);
                return newSet;
            });
        } else {
            await supabase
                .from('saved_items')
                .insert({
                    user_id: user.id,
                    item_id: scholarshipId,
                    item_type: 'scholarship'
                });

            setSavedItems(prev => new Set([...prev, scholarshipId]));
        }
    };

    const handleSearch = () => {
        fetchScholarships();
    };

    return (
        <div className="page">
            <div className="page-header">
                <div className="container">
                    <div className="page-header-content">
                        <div>
                            <h1>
                                <GraduationCap className="page-icon" />
                                Scholarships
                            </h1>
                            <p className="page-subtitle">Discover funding opportunities for your education abroad</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="filters-section">
                    <div className="search-bar-full">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search scholarships..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        />
                        <button className="btn btn-primary" onClick={handleSearch}>
                            Search
                        </button>
                    </div>

                    <div className="filters-grid">
                        <div className="filter-group">
                            <label>
                                <MapPin size={16} />
                                Country
                            </label>
                            <select
                                className="select"
                                value={selectedCountry}
                                onChange={(e) => setSelectedCountry(e.target.value)}
                            >
                                <option value="">All Countries</option>
                                {countries.map(country => (
                                    <option key={country} value={country}>{country}</option>
                                ))}
                            </select>
                        </div>

                        <div className="filter-group">
                            <label>
                                <GraduationCap size={16} />
                                Level
                            </label>
                            <select
                                className="select"
                                value={selectedLevel}
                                onChange={(e) => setSelectedLevel(e.target.value)}
                            >
                                <option value="">All Levels</option>
                                {levels.map(level => (
                                    <option key={level} value={level}>{level}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading scholarships...</p>
                    </div>
                ) : (
                    <>
                        <p className="results-count">{scholarships.length} scholarships found</p>
                        <div className="grid grid-3">
                            {scholarships.map((scholarship) => (
                                <div key={scholarship.id} className="opportunity-card">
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

                                        <Link to={`/scholarship/${scholarship.id}`}>
                                            <h3 className="card-title">{scholarship.title}</h3>
                                        </Link>

                                        {scholarship.university && (
                                            <p className="card-company">{scholarship.university}</p>
                                        )}

                                        <p className="card-description line-clamp-3">{scholarship.description}</p>

                                        <div className="card-meta-list">
                                            <div className="card-meta">
                                                <Award size={16} />
                                                <span>{scholarship.amount}</span>
                                            </div>
                                            <div className="card-meta">
                                                <Calendar size={16} />
                                                <span>Deadline: {format(new Date(scholarship.deadline), 'MMM dd, yyyy')}</span>
                                            </div>
                                        </div>

                                        <div className="card-actions">
                                            <Link
                                                to={`/scholarship/${scholarship.id}`}
                                                className="btn btn-primary btn-sm"
                                            >
                                                View Details
                                            </Link>
                                            <button
                                                className={`btn btn-secondary btn-sm ${savedItems.has(scholarship.id) ? 'saved' : ''}`}
                                                onClick={() => toggleSave(scholarship.id)}
                                            >
                                                <BookmarkIcon size={16} fill={savedItems.has(scholarship.id) ? 'currentColor' : 'none'} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {scholarships.length === 0 && (
                            <div className="empty-state">
                                <GraduationCap size={64} />
                                <h3>No scholarships found</h3>
                                <p>Try adjusting your filters or search query</p>
                            </div>
                        )}
                    </>
                )}
            </div>

            <style>{`
        .page {
          min-height: 100vh;
          padding-bottom: var(--spacing-2xl);
        }

        .page-header {
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          padding: var(--spacing-2xl) 0;
          margin-bottom: var(--spacing-2xl);
        }

        .page-header-content h1 {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          font-size: 2.5rem;
          margin-bottom: var(--spacing-sm);
        }

        .page-icon {
          width: 48px;
          height: 48px;
          color: var(--primary);
        }

        .page-subtitle {
          font-size: 1.125rem;
          color: var(--text-secondary);
        }

        .filters-section {
          margin-bottom: var(--spacing-2xl);
        }

        .search-bar-full {
          display: flex;
          gap: var(--spacing-sm);
          align-items: center;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: var(--spacing-sm);
          margin-bottom: var(--spacing-lg);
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

        .filters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-md);
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .filter-group label {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          color: var(--text-primary);
          font-weight: 500;
          font-size: 0.875rem;
        }

        .results-count {
          color: var(--text-secondary);
          margin-bottom: var(--spacing-lg);
        }

        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-2xl);
          gap: var(--spacing-lg);
          color: var(--text-secondary);
        }

        .opportunity-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
          overflow: hidden;
          transition: all 0.3s ease;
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
          transition: color 0.3s ease;
        }

        .card-title:hover {
          color: var(--primary-light);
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

        .card-meta-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
          padding: var(--spacing-md) 0;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          margin-bottom: var(--spacing-md);
        }

        .card-meta {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .card-actions {
          display: flex;
          gap: var(--spacing-sm);
        }

        .card-actions .btn-primary {
          flex: 1;
        }

        .btn.saved {
          color: var(--primary);
        }

        .empty-state {
          text-align: center;
          padding: var(--spacing-2xl);
          color: var(--text-secondary);
        }

        .empty-state svg {
          color: var(--text-muted);
          margin-bottom: var(--spacing-lg);
        }

        @media (max-width: 768px) {
          .search-bar-full {
            flex-direction: column;
            align-items: stretch;
          }

          .filters-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
}
