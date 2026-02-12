import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import {
    Calendar,
    MapPin,
    Briefcase,
    DollarSign,
    Globe,
    ExternalLink,
    BookmarkPlus,
    Bookmark,
    ArrowLeft,
    CheckCircle,
    Clock,
    Building,
    Users,
    Tag
} from 'lucide-react';
import { format } from 'date-fns';

export default function JobDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [isSaved, setIsSaved] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchJob();
        checkUser();
    }, [id]);

    const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        if (user) {
            checkIfSaved(user.id);
        }
    };

    const fetchJob = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('jobs')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching job:', error);
            navigate('/jobs');
        } else {
            setJob(data);
        }
        setLoading(false);
    };

    const checkIfSaved = async (userId) => {
        const { data } = await supabase
            .from('saved_items')
            .select('id')
            .eq('user_id', userId)
            .eq('item_type', 'job')
            .eq('item_id', id)
            .single();

        setIsSaved(!!data);
    };

    const toggleSave = async () => {
        if (!user) {
            navigate('/auth?mode=login');
            return;
        }

        setSaving(true);

        if (isSaved) {
            await supabase
                .from('saved_items')
                .delete()
                .eq('user_id', user.id)
                .eq('item_type', 'job')
                .eq('item_id', id);
            setIsSaved(false);
        } else {
            await supabase
                .from('saved_items')
                .insert({
                    user_id: user.id,
                    item_type: 'job',
                    item_id: id
                });
            setIsSaved(true);
        }

        setSaving(false);
    };

    if (loading) {
        return (
            <div className="page">
                <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <div className="spinner" style={{ margin: '0 auto' }}></div>
                    <p style={{ marginTop: '1rem' }}>Loading job details...</p>
                </div>
            </div>
        );
    }

    if (!job) {
        return null;
    }

    return (
        <div className="page job-detail-page">
            <div className="container">
                {/* Back Button */}
                <Link to="/jobs" className="back-button">
                    <ArrowLeft size={20} />
                    Back to Jobs
                </Link>

                <div className="detail-grid">
                    {/* Main Content */}
                    <div className="detail-main">
                        <div className="detail-header">
                            <div className="detail-badges">
                                <span className="badge badge-primary">
                                    <MapPin size={14} />
                                    {job.country}
                                </span>
                                <span className="badge">
                                    <Tag size={14} />
                                    {job.category}
                                </span>
                                <span className="badge">
                                    <Briefcase size={14} />
                                    {job.type || 'Full-time'}
                                </span>
                            </div>

                            <h1 className="detail-title">{job.title}</h1>

                            <div className="company-info">
                                <Building size={24} />
                                <span className="company-name">{job.company}</span>
                            </div>

                            <div className="detail-meta">
                                <div className="meta-item">
                                    <DollarSign size={18} />
                                    <span>{job.salary_range}</span>
                                </div>
                                <div className="meta-item">
                                    <MapPin size={18} />
                                    <span>{job.location || job.country}</span>
                                </div>
                                <div className="meta-item">
                                    <Calendar size={18} />
                                    <span>Posted: {format(new Date(job.created_at), 'MMM dd, yyyy')}</span>
                                </div>
                            </div>
                        </div>

                        <div className="detail-section">
                            <h2>About the Role</h2>
                            <p className="detail-description">{job.description}</p>
                        </div>

                        {job.requirements && (
                            <div className="detail-section">
                                <h2>
                                    <CheckCircle size={24} />
                                    Requirements
                                </h2>
                                <div className="requirements-list">
                                    {job.requirements.split('\n').map((req, index) => (
                                        <div key={index} className="requirement-item">
                                            <CheckCircle size={16} />
                                            <span>{req}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {job.responsibilities && (
                            <div className="detail-section">
                                <h2>
                                    <Users size={24} />
                                    Responsibilities
                                </h2>
                                <div className="requirements-list">
                                    {job.responsibilities.split('\n').map((resp, index) => (
                                        <div key={index} className="requirement-item">
                                            <CheckCircle size={16} />
                                            <span>{resp}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {job.benefits && (
                            <div className="detail-section">
                                <h2>Benefits & Perks</h2>
                                <p>{job.benefits}</p>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="detail-sidebar">
                        <div className="sidebar-card">
                            <h3>Quick Actions</h3>

                            <button
                                className="btn btn-primary w-full"
                                onClick={toggleSave}
                                disabled={saving}
                            >
                                {isSaved ? (
                                    <>
                                        <Bookmark size={20} />
                                        Saved
                                    </>
                                ) : (
                                    <>
                                        <BookmarkPlus size={20} />
                                        Save for Later
                                    </>
                                )}
                            </button>

                            {job.application_url && (
                                <a
                                    href={job.application_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline w-full"
                                >
                                    <ExternalLink size={20} />
                                    Apply Now
                                </a>
                            )}
                        </div>

                        <div className="sidebar-card">
                            <h3>
                                <Building size={20} />
                                Company Details
                            </h3>
                            <div className="info-item">
                                <span className="info-label">Company:</span>
                                <span className="info-value">{job.company}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Location:</span>
                                <span className="info-value">{job.country}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Industry:</span>
                                <span className="info-value">{job.category}</span>
                            </div>
                        </div>

                        <div className="sidebar-card">
                            <h3>
                                <DollarSign size={20} />
                                Compensation
                            </h3>
                            <div className="info-item">
                                <span className="info-label">Salary Range:</span>
                                <span className="info-value">{job.salary_range}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Job Type:</span>
                                <span className="info-value">{job.type || 'Full-time'}</span>
                            </div>
                        </div>

                        {job.visa_sponsorship && (
                            <div className="sidebar-card highlight-card">
                                <h3>
                                    <Globe size={20} />
                                    Visa Sponsorship
                                </h3>
                                <p style={{ margin: 0, color: 'var(--success)' }}>
                                    ✓ Visa sponsorship available
                                </p>
                            </div>
                        )}

                        <div className="sidebar-card">
                            <h3>
                                <Clock size={20} />
                                Job Posted
                            </h3>
                            <p style={{ margin: 0 }}>
                                {format(new Date(job.created_at), 'MMMM dd, yyyy')}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .job-detail-page {
                    padding: var(--spacing-2xl) 0;
                    min-height: calc(100vh - 200px);
                }

                .back-button {
                    display: inline-flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                    color: var(--text-secondary);
                    margin-bottom: var(--spacing-xl);
                    transition: color 0.3s ease;
                    text-decoration: none;
                }

                .back-button:hover {
                    color: var(--primary);
                }

                .detail-grid {
                    display: grid;
                    grid-template-columns: 1fr 380px;
                    gap: var(--spacing-2xl);
                }

                .detail-main {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-2xl);
                }

                .detail-header {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-lg);
                }

                .detail-badges {
                    display: flex;
                    gap: var(--spacing-sm);
                    flex-wrap: wrap;
                }

                .detail-title {
                    font-size: 2.5rem;
                    line-height: 1.2;
                    margin: 0;
                }

                .company-info {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                }

                .company-name {
                    font-size: 1.25rem;
                    font-weight: 600;
                    color: var(--primary);
                }

                .detail-meta {
                    display: flex;
                    gap: var(--spacing-xl);
                    flex-wrap: wrap;
                }

                .meta-item {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                    color: var(--text-secondary);
                }

                .detail-section {
                    background: var(--surface);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-xl);
                    padding: var(--spacing-xl);
                }

                .detail-section h2 {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                    margin-bottom: var(--spacing-lg);
                    color: var(--text-primary);
                }

                .detail-description {
                    line-height: 1.8;
                    color: var(--text-secondary);
                }

                .requirements-list {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-md);
                }

                .requirement-item {
                    display: flex;
                    align-items: flex-start;
                    gap: var(--spacing-sm);
                    color: var(--text-secondary);
                }

                .requirement-item svg {
                    color: var(--primary);
                    flex-shrink: 0;
                    margin-top: 2px;
                }

                .detail-sidebar {
                    display: flex;
                    flex-direction: column;
                    gap: var(--spacing-lg);
                }

                .sidebar-card {
                    background: var(--surface);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-xl);
                    padding: var(--spacing-xl);
                }

                .highlight-card {
                    border-color: var(--success);
                    background: rgba(16, 185, 129, 0.1);
                }

                .sidebar-card h3 {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                    margin-bottom: var(--spacing-lg);
                    font-size: 1.125rem;
                }

                .sidebar-card .btn {
                    margin-bottom: var(--spacing-md);
                }

                .sidebar-card .btn:last-child {
                    margin-bottom: 0;
                }

                .info-item {
                    display: flex;
                    justify-content: space-between;
                    padding: var(--spacing-sm) 0;
                    border-bottom: 1px solid var(--border);
                }

                .info-item:last-child {
                    border-bottom: none;
                }

                .info-label {
                    color: var(--text-secondary);
                    font-size: 0.875rem;
                }

                .info-value {
                    color: var(--text-primary);
                    font-weight: 600;
                }

                .w-full {
                    width: 100%;
                }

                @media (max-width: 968px) {
                    .detail-grid {
                        grid-template-columns: 1fr;
                    }

                    .detail-title {
                        font-size: 2rem;
                    }
                }
            `}</style>
        </div>
    );
}
