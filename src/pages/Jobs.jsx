import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Search, MapPin, Briefcase, DollarSign, Filter, BookmarkPlus, Bookmark, Building } from 'lucide-react';
import { format } from 'date-fns';

export default function Jobs() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [countryFilter, setCountryFilter] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [user, setUser] = useState(null);
    const [savedJobs, setSavedJobs] = useState(new Set());

    const countries = ['USA', 'Canada', 'UK', 'Germany', 'Australia', 'UAE'];
    const categories = ['Healthcare', 'Technology', 'Engineering', 'Education', 'Business', 'Hospitality'];

    useEffect(() => {
        fetchJobs();
        checkUser();
    }, [searchQuery, countryFilter, categoryFilter]);

    const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        if (user) {
            fetchSavedJobs(user.id);
        }
    };

    const fetchSavedJobs = async (userId) => {
        const { data } = await supabase
            .from('saved_items')
            .select('item_id')
            .eq('user_id', userId)
            .eq('item_type', 'job');

        if (data) {
            setSavedJobs(new Set(data.map(item => item.item_id)));
        }
    };

    const fetchJobs = async () => {
        setLoading(true);

        let query = supabase
            .from('jobs')
            .select('*')
            .eq('is_active', true);

        if (searchQuery) {
            query = query.or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%,company.ilike.%${searchQuery}%`);
        }

        if (countryFilter) {
            query = query.eq('country', countryFilter);
        }

        if (categoryFilter) {
            query = query.eq('category', categoryFilter);
        }

        query = query.order('created_at', { ascending: false });

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching jobs:', error);
        } else {
            setJobs(data || []);
        }

        setLoading(false);
    };

    const toggleSave = async (jobId, e) => {
        e.preventDefault();

        if (!user) {
            window.location.href = '/auth?mode=login';
            return;
        }

        const newSavedJobs = new Set(savedJobs);

        if (savedJobs.has(jobId)) {
            await supabase
                .from('saved_items')
                .delete()
                .eq('user_id', user.id)
                .eq('item_type', 'job')
                .eq('item_id', jobId);
            newSavedJobs.delete(jobId);
        } else {
            await supabase
                .from('saved_items')
                .insert({
                    user_id: user.id,
                    item_type: 'job',
                    item_id: jobId
                });
            newSavedJobs.add(jobId);
        }

        setSavedJobs(newSavedJobs);
    };

    const handleSearch = () => {
        if (searchQuery) {
            setSearchParams({ q: searchQuery });
        } else {
            setSearchParams({});
        }
    };

    return (
        <div className="page jobs-page">
            <div className="container">
                {/* Header */}
                <div className="page-header">
                    <h1>International Job Opportunities</h1>
                    <p>Find your dream job abroad from thousands of verified opportunities</p>
                </div>

                {/* Search & Filters */}
                <div className="filters-section">
                    <div className="search-wrapper">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search jobs by title, company, or description..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        />
                        <button className="btn btn-primary" onClick={handleSearch}>
                            Search
                        </button>
                    </div>

                    <div className="filters">
                        <div className="filter-group">
                            <Filter size={18} />
                            <select
                                className="select"
                                value={countryFilter}
                                onChange={(e) => setCountryFilter(e.target.value)}
                            >
                                <option value="">All Countries</option>
                                {countries.map(country => (
                                    <option key={country} value={country}>{country}</option>
                                ))}
                            </select>
                        </div>

                        <div className="filter-group">
                            <select
                                className="select"
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                            >
                                <option value="">All Categories</option>
                                {categories.map(category => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <div className="results-info">
                    <p>{loading ? 'Loading...' : `${jobs.length} job${jobs.length !== 1 ? 's' : ''} found`}</p>
                </div>

                {/* Jobs List */}
                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading jobs...</p>
                    </div>
                ) : jobs.length === 0 ? (
                    <div className="empty-state">
                        <Briefcase size={64} />
                        <h3>No jobs found</h3>
                        <p>Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <div className="grid grid-3">
                        {jobs.map((job) => (
                            <Link
                                key={job.id}
                                to={`/job/${job.id}`}
                                className="job-card"
                            >
                                <div className="card-header">
                                    <div className="card-badges">
                                        <span className="badge badge-primary">
                                            <MapPin size={12} />
                                            {job.country}
                                        </span>
                                        <span className="badge">
                                            {job.category}
                                        </span>
                                    </div>
                                    <button
                                        className="save-button"
                                        onClick={(e) => toggleSave(job.id, e)}
                                        title={savedJobs.has(job.id) ? 'Unsave' : 'Save'}
                                    >
                                        {savedJobs.has(job.id) ? (
                                            <Bookmark size={20} fill="currentColor" />
                                        ) : (
                                            <BookmarkPlus size={20} />
                                        )}
                                    </button>
                                </div>

                                <div className="company-info">
                                    <Building size={18} />
                                    <span className="company-name">{job.company}</span>
                                </div>

                                <h3 className="card-title">{job.title}</h3>
                                <p className="card-description line-clamp-2">{job.description}</p>

                                <div className="card-footer">
                                    <div className="card-meta">
                                        <DollarSign size={16} />
                                        <span>{job.salary_range}</span>
                                    </div>
                                    <span className="card-date">{format(new Date(job.created_at), 'MMM dd')}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
                .jobs-page {
                    padding: var(--spacing-2xl) 0;
                    min-height: 100vh;
                }

                .page-header {
                    text-align: center;
                    margin-bottom: var(--spacing-2xl);
                }

                .page-header h1 {
                    margin-bottom: var(--spacing-sm);
                }

                .page-header p {
                    color: var(--text-secondary);
                    font-size: 1.125rem;
                }

                .filters-section {
                    background: var(--surface);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-xl);
                    padding: var(--spacing-xl);
                    margin-bottom: var(--spacing-xl);
                }

                .search-wrapper {
                    display: flex;
                    gap: var(--spacing-sm);
                    align-items: center;
                    margin-bottom: var(--spacing-lg);
                }

                .search-icon {
                    color: var(--text-muted);
                }

                .search-input {
                    flex: 1;
                    background: var(--surface-light);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-md);
                    padding: 0.75rem 1rem;
                    color: var(--text-primary);
                    font-size: 1rem;
                }

                .search-input:focus {
                    outline: none;
                    border-color: var(--primary);
                    box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.1);
                }

                .filters {
                    display: flex;
                    gap: var(--spacing-md);
                    flex-wrap: wrap;
                }

                .filter-group {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                    flex: 1;
                    min-width: 200px;
                }

                .results-info {
                    margin-bottom: var(--spacing-lg);
                    color: var(--text-secondary);
                }

                .loading-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 4rem 0;
                    gap: var(--spacing-md);
                }

                .empty-state {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 4rem 0;
                    color: var(--text-secondary);
                }

                .empty-state svg {
                    margin-bottom: var(--spacing-lg);
                    opacity: 0.5;
                }

                .job-card {
                    background: var(--surface);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-xl);
                    padding: var(--spacing-xl);
                    transition: all 0.3s ease;
                    text-decoration: none;
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .job-card:hover {
                    transform: translateY(-4px);
                    box-shadow: var(--shadow-lg);
                    border-color: var(--primary);
                }

                .card-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }

                .card-badges {
                    display: flex;
                    gap: var(--spacing-sm);
                    flex-wrap: wrap;
                }

                .save-button {
                    background: none;
                    border: none;
                    color: var(--text-muted);
                    cursor: pointer;
                    padding: var(--spacing-xs);
                    border-radius: var(--radius-md);
                    transition: all 0.3s ease;
                }

                .save-button:hover {
                    color: var(--primary);
                    background: rgba(234, 179, 8, 0.1);
                }

                .company-info {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                }

                .company-name {
                    color: var(--primary);
                    font-weight: 600;
                    font-size: 0.9375rem;
                }

                .card-title {
                    font-size: 1.25rem;
                    color: var(--text-primary);
                    margin: 0;
                }

                .card-description {
                    color: var(--text-secondary);
                    line-height: 1.6;
                    margin: 0;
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

                .card-date {
                    color: var(--text-muted);
                    font-size: 0.875rem;
                }

                @media (max-width: 640px) {
                    .search-wrapper {
                        flex-direction: column;
                    }

                    .filter-group {
                        min-width: 100%;
                    }
                }
            `}</style>
        </div>
    );
}
