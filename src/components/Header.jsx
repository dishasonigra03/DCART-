import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MessageSquare, Briefcase, User, PlusCircle, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { supabase } from '../lib/supabase';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user, profile, logout } = useAuthStore();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/search');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    logout();
    navigate('/'); // Redirect to landing page after logout
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo-section">
          <Link to="/" className="logo">
            <div className="logo-icon" style={{ width: '32px', height: '32px', fontSize: '1.1rem' }}>D</div>
            <span className="logo-text" style={{ color: 'var(--primary-color)', fontWeight: '900' }}>Dkart</span>
          </Link>
        </div>
        
        <div className="search-section">
          <div className="search-bar">
            <div className="search-input-wrapper">
              <Search size={18} className="search-icon-inner" />
              <input 
                type="text" 
                placeholder="Search for medical equipment, manufacturers..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <button className="search-button" onClick={handleSearch}>Search</button>
          </div>
        </div>

        <div className="actions-section">
          {user && (
            <>
              <Link to="/messages" className="action-link">
                <MessageSquare size={20} />
                <span>Messages</span>
              </Link>
              
              <Link to="/dashboard" className="action-link">
                <LayoutDashboard size={20} />
                <span>My Profile</span>
              </Link>
            </>
          )}

          {user ? (
            <button onClick={handleLogout} className="action-link" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          ) : (
            <Link to="/login" className="action-link sign-in">
              <User size={20} />
              <span>Sign In</span>
            </Link>
          )}

          <Link to="/post-listing" className="header-post-btn">
            Sell Equipment
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
