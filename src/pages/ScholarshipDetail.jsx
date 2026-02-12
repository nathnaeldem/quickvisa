import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import {
    Calendar,
    MapPin,
    GraduationCap,
    Award,
    Globe,
    ExternalLink,
    BookmarkPlus,
    Bookmark,
    ArrowLeft,
    CheckCircle,
    Clock,
    Users
} from 'lucide-react';
import { format } from 'date-fns';

export default function ScholarshipDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [scholarship, setScholarship] = useState(null);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [isSaved, setIsSaved] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchScholarship();
        checkUser();
    }, [id]);

    const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        if (user) {
            checkIfSaved(user.id);
        }
    };

    const fetchScholarship = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('scholarships')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching scholarship:', error);
            navigate('/scholarships');
        } else {
            setScholarship(data);
        }
        setLoading(false);
    };

    const checkIfSaved = async (userId) => {
        const { data } = await supabase
            .from('saved_items')
            .select('id')
            .eq('user_id', userId)
            .eq('item_type', 'scholarship')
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
                .eq('item_type', 'scholarship')
                .eq('item_id', id);
            setIsSaved(false);
        } else {
            await supabase
                .from('saved_items')
                .insert({
                    user_id: user.id,
                    item_type: 'scholarship',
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
                    <p style={{ marginTop: '1rem' }}>Loading scholarship details...</p>
                </div>
            </div>
        );
    }

    if (!scholarship) {
        return null;
    }

    const isDeadlinePassed = new Date(scholarship.deadline) < new Date();

    return (
        <div className="page scholarship-detail-page">
            <div className="container">
                {/* Back Button */}
                <Link to="/scholarships" className="back-button">
                    <ArrowLeft size={20} />
                    Back to Scholarships
                </Link>

                <div className="detail-grid">
                    {/* Main Content */}
                    <div className="detail-main">
                        {scholarship.image_url && (
                            <div className="detail-image">
                                <img src={scholarship.image_url} alt={scholarship.title} />
                            </div>
                        )}

                        <div className="detail-header">
                            <div className="detail-badges">
                                <span className="badge badge-primary">
                                    <MapPin size={14} />
                                    {scholarship.country}
                                </span>
                                <span className="badge">
                                    <GraduationCap size={14} />
                                    {scholarship.level}
                                </span>
                                {isDeadlinePassed && (
                                    <span className="badge" style={{ background: 'rgba(239, 68, 68, 0.2)', color: 'var(--error)', borderColor: 'var(--error)' }}>
                                        Deadline Passed
                                    </span>
                                )}
                            </div>

                            <h1 className="detail-title">{scholarship.title}</h1>

                            <div className="detail-meta">
                                <div className="meta-item">
                                    <Award size={18} />
                                    <span>{scholarship.amount}</span>
                                </div>
                                <div className="meta-item">
                                    <Calendar size={18} />
                                    <span>Deadline: {format(new Date(scholarship.deadline), 'MMM dd, yyyy')}</span>
                                </div>
                                {scholarship.field && (
                                    <div className="meta-item">
                                        <Globe size={18} />
                                        <span>{scholarship.field}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="detail-section">
                            <h2>Description</h2>
                            <p className="detail-description">{scholarship.description}</p>
                        </div>

                        {scholarship.requirements && (
                            <div className="detail-section">
                                <h2>
                                    <CheckCircle size={24} />
                                    Requirements
                                </h2>
                                <div className="requirements-list">
                                    {scholarship.requirements.split('\n').map((req, index) => (
                                        <div key={index} className="requirement-item">
                                            <CheckCircle size={16} />
                                            <span>{req}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {scholarship.benefits && (
                            <div className="detail-section">
                                <h2>Benefits</h2>
                                <p>{scholarship.benefits}</p>
                            </div>
                        )}

                        {scholarship.application_process && (
                            <div className="detail-section">
                                <h2>Application Process</h2>
                                <p>{scholarship.application_process}</p>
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

                            {scholarship.application_url && (
                                <a
                                    href={scholarship.application_url}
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
                                <Clock size={20} />
                                Important Dates
                            </h3>
                            <div className="info-item">
                                <span className="info-label">Deadline:</span>
                                <span className="info-value">
                                    {format(new Date(scholarship.deadline), 'MMMM dd, yyyy')}
                                </span>
                            </div>
                            {!isDeadlinePassed && (
                                <div className="info-item">
                                    <span className="info-label">Time Left:</span>
                                    <span className="info-value" style={{ color: 'var(--primary)' }}>
                                        {Math.ceil((new Date(scholarship.deadline) - new Date()) / (1000 * 60 * 60 * 24))} days
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="sidebar-card">
                            <h3>
                                <Award size={20} />
                                Scholarship Details
                            </h3>
                            <div className="info-item">
                                <span className="info-label">Amount:</span>
                                <span className="info-value">{scholarship.amount}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Country:</span>
                                <span className="info-value">{scholarship.country}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Level:</span>
                                <span className="info-value">{scholarship.level}</span>
                            </div>
                            {scholarship.field && (
                                <div className="info-item">
                                    <span className="info-label">Field:</span>
                                    <span className="info-value">{scholarship.field}</span>
                                </div>
                            )}
                        </div>

                        {scholarship.university && (
                            <div className="sidebar-card">
                                <h3>
                                    <Users size={20} />
                                    Institution
                                </h3>
                                <p>{scholarship.university}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .scholarship-detail-page {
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

                .detail-image {
                    width: 100%;
                    height: 400px;
                    border-radius: var(--radius-xl);
                    overflow: hidden;
                }

                .detail-image img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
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

                    .detail-image {
                        height: 300px;
                    }
                }
            `}</style>
        </div>
    );
}
