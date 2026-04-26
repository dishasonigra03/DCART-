import { useAuthStore } from '../../store/useAuthStore';
import { User, Building, ShieldCheck, MapPin, Award, Zap, MessageSquare, Package, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { profile } = useAuthStore();
  const isAdmin = profile?.role === 'admin';
  const isSeller = profile?.role === 'seller';
  const isBuyer = profile?.role === 'buyer';

  return (
    <div className="premium-profile-container">

      {/* Header Banner */}
      <div className="profile-header-banner">
        <div className="profile-avatar-large">
          {profile?.full_name ? profile.full_name[0].toUpperCase() : 'U'}
        </div>
        <div className="profile-header-text">
          <h1>{profile?.full_name || 'Your Account'}</h1>
          <p>{profile?.role?.toUpperCase()} ACCOUNT{profile?.company_name ? ` • ${profile.company_name}` : ''}</p>
        </div>
        <div className="profile-badges-row">
          {profile?.is_verified && (
            <div className="trust-badge">
              <ShieldCheck size={14} />
              <span>Verified</span>
            </div>
          )}
          {profile?.plan_tier === 'pro' && (
            <div className="plan-badge">
              <Zap size={14} fill="currentColor" />
              <span>PRO</span>
            </div>
          )}
        </div>
      </div>

      {/* ── ADMIN VIEW ── */}
      {isAdmin && (
        <div className="profile-sections-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="profile-card-premium">
            <div className="card-header">
              <ShieldCheck size={20} />
              <h3>Administrator Account</h3>
            </div>
            <div className="card-body">
              <div className="info-row">
                <span className="label">Name</span>
                <span className="value">{profile?.full_name || '—'}</span>
              </div>
              <div className="info-row">
                <span className="label">Role</span>
                <span className="role-tag admin">ADMIN</span>
              </div>
              <div className="info-row">
                <span className="label">Access Level</span>
                <span className="value" style={{ color: 'var(--primary-color)', fontWeight: '800' }}>Full Platform Access</span>
              </div>
              <div className="info-row" style={{ paddingTop: '1.5rem' }}>
                <Link
                  to="/dashboard/admin"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '12px 24px', background: 'var(--primary-color)',
                    color: 'white', borderRadius: '10px', fontWeight: '700',
                    textDecoration: 'none', fontSize: '0.95rem'
                  }}
                >
                  <ShieldCheck size={16} />
                  Open Admin Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SELLER / BUYER VIEW ── */}
      {!isAdmin && (
        <div className="profile-sections-grid">

          {/* Card 1: Personal Info */}
          <div className="profile-card-premium">
            <div className="card-header">
              <User size={20} />
              <h3>Personal Information</h3>
            </div>
            <div className="card-body">
              <div className="info-row">
                <span className="label">Full Name</span>
                <span className="value">{profile?.full_name || '—'}</span>
              </div>
              <div className="info-row">
                <span className="label">Account ID</span>
                <span className="value" style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>
                  #{profile?.id?.substring(0, 8)}
                </span>
              </div>
              <div className="info-row">
                <span className="label">Role</span>
                <span className={`role-tag ${profile?.role}`}>{profile?.role?.toUpperCase()}</span>
              </div>
              <div className="info-row">
                <span className="label">Verified</span>
                <span className="value">{profile?.is_verified ? '✅ Verified' : '⏳ Pending'}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Business Details */}
          <div className="profile-card-premium">
            <div className="card-header">
              <Building size={20} />
              <h3>Business Details</h3>
            </div>
            <div className="card-body">
              <div className="info-row">
                <span className="label">Company</span>
                <span className="value">{profile?.company_name || 'Individual'}</span>
              </div>
              <div className="info-row">
                <span className="label">Location</span>
                <span className="value" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={14} color="var(--primary-color)" />
                  India
                </span>
              </div>
              <div className="info-row">
                <span className="label">Trust Score</span>
                <span className="value" style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%' }}>
                  <div style={{ flex: 1, height: '8px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                    <div style={{ width: `${profile?.trust_score || 75}%`, height: '100%', background: 'var(--primary-color)', borderRadius: '10px' }}></div>
                  </div>
                  <span style={{ whiteSpace: 'nowrap', fontSize: '0.85rem', fontWeight: '700' }}>
                    {profile?.trust_score || 75}%
                  </span>
                </span>
              </div>
              {isSeller && (
                <div className="info-row">
                  <span className="label">KYC Status</span>
                  {profile?.is_verified ? (
                    <span className="value" style={{ color: '#10b981', fontWeight: '700' }}>✅ Approved</span>
                  ) : (
                    <Link to="/dashboard/kyc" style={{ color: 'var(--primary-color)', fontWeight: '700', textDecoration: 'none' }}>
                      Upload Documents →
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Card 3: Activity Stats */}
          <div className="profile-card-premium">
            <div className="card-header">
              <Award size={20} />
              <h3>Activity & Credits</h3>
            </div>
            <div className="card-body">
              <div className="stats-row">
                <div className="stat-box">
                  <span className="stat-val">{profile?.credits_balance ?? 0}</span>
                  <span className="stat-lbl">Credits</span>
                </div>
                <div className="stat-box">
                  <span className="stat-val">0</span>
                  <span className="stat-lbl">Active Deals</span>
                </div>
                <div className="stat-box">
                  <span className="stat-val">{profile?.plan_tier === 'pro' ? 'PRO' : 'FREE'}</span>
                  <span className="stat-lbl">Plan</span>
                </div>
              </div>

              {/* Quick Actions */}
                <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <Link
                    to="/messages"
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '10px 16px', background: 'var(--primary-soft)',
                      color: 'var(--primary-color)', borderRadius: '10px',
                      fontWeight: '700', textDecoration: 'none', fontSize: '0.9rem'
                    }}
                  >
                    <MessageSquare size={16} />
                    View My Messages
                  </Link>

                  {isBuyer && (
                    <Link
                      to="/dashboard/service-requests"
                      style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        padding: '10px 16px', background: '#fef2f2',
                        color: '#dc2626', borderRadius: '10px',
                        fontWeight: '700', textDecoration: 'none', fontSize: '0.9rem'
                      }}
                    >
                      <Wrench size={16} />
                      Raise Service Request
                    </Link>
                  )}

                  {isSeller && (
                    <Link
                      to="/dashboard/my-listings"
                      style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        padding: '10px 16px', background: '#f8fafc',
                        color: 'var(--text-main)', borderRadius: '10px',
                        fontWeight: '700', textDecoration: 'none', fontSize: '0.9rem',
                        border: '1px solid var(--border-soft)'
                      }}
                    >
                      <Package size={16} />
                      Manage My Listings
                    </Link>
                  )}
                </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Profile;
