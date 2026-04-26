import { useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { supabase } from '../lib/supabase';
import { LogOut, User, ShieldAlert, Zap, BarChart2, UploadCloud, Package, ShoppingBag, MessageSquare, Wrench } from 'lucide-react';

const DashboardLayout = () => {
  const { profile, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // If no profile (user not logged in), redirect to login
    if (!profile) {
      navigate('/login');
    }
  }, [profile, navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    logout();
    navigate('/'); // Per user request: redirect to landing page after sign-out
  };

  const isSeller = profile?.role === 'seller';
  const isBuyer = profile?.role === 'buyer';
  const isAdmin = profile?.role === 'admin';
  const isPro = profile?.plan_tier === 'pro';

  const isActive = (path) => location.pathname === path;

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="logo-icon">D</div>
          <div>
            <h2>Dkart</h2>
            <p className="subtitle">B2B Marketplace</p>
          </div>
        </div>

        <div className="user-context-card">
          <div className="user-avatar-small">
            {profile?.full_name ? profile.full_name[0].toUpperCase() : 'U'}
          </div>
          <div className="user-info-sidebar">
            <span className="user-name">{profile?.full_name || 'User'}</span>
            <span className="user-role-badge">{profile?.role?.toUpperCase()}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {/* Common: Profile */}
          <Link to="/dashboard" className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}>
            <User size={18} />
            My Profile
          </Link>

          {/* Admin-only nav */}
          {isAdmin && (
            <Link to="/dashboard/admin" className={`nav-item ${isActive('/dashboard/admin') ? 'active' : ''}`}>
              <ShieldAlert size={18} />
              Admin Panel
            </Link>
          )}

          {/* Buyer + Seller nav (not admin) */}
          {!isAdmin && (
            <>
              <Link to="/search" className={`nav-item ${isActive('/search') ? 'active' : ''}`}>
                <ShoppingBag size={18} />
                Browse Marketplace
              </Link>

              <Link to="/messages" className={`nav-item ${isActive('/messages') ? 'active' : ''}`}>
                <MessageSquare size={18} />
                Messages
              </Link>
              
              {isBuyer && (
                <Link to="/dashboard/service-requests" className={`nav-item ${isActive('/dashboard/service-requests') ? 'active' : ''}`}>
                  <Wrench size={18} />
                  Service Requests
                </Link>
              )}

              <Link to="/dashboard/credits" className={`nav-item ${isActive('/dashboard/credits') ? 'active' : ''}`}>
                <Zap size={18} />
                Buy Credits
              </Link>
            </>
          )}

          {/* Seller-only nav */}
          {isSeller && (
            <>
              <Link to="/dashboard/my-listings" className={`nav-item ${isActive('/dashboard/my-listings') ? 'active' : ''}`}>
                <Package size={18} />
                My Listings
              </Link>

              <Link to="/dashboard/kyc" className={`nav-item ${isActive('/dashboard/kyc') ? 'active' : ''}`}>
                <ShieldAlert size={18} />
                KYC Verification
                {!profile?.is_verified && <span className="status-dot red"></span>}
              </Link>

              <Link to="/dashboard/analytics" className={`nav-item ${isActive('/dashboard/analytics') ? 'active' : ''}`}>
                <BarChart2 size={18} />
                Analytics
                {!isPro && <span className="pro-tag">PRO</span>}
              </Link>

              <Link to="/dashboard/bulk-upload" className={`nav-item ${isActive('/dashboard/bulk-upload') ? 'active' : ''}`}>
                <UploadCloud size={18} />
                Bulk Import
              </Link>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <h3>
            Welcome, {profile?.full_name || 'User'}
            {isPro && <span className="pro-badge inline">PRO</span>}
          </h3>
          {!isAdmin && (
            <div className="topbar-actions">
              <span className="credits-badge">⚡ {profile?.credits_balance || 0} Credits</span>
            </div>
          )}
        </header>

        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
