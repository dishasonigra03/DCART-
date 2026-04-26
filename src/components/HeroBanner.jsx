import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, CheckCircle } from 'lucide-react';

const HeroBanner = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <section className="hero-banner">
      <div className="hero-mesh"></div>
      <div className="hero-container">
        <div className="hero-content">
          <div className="trust-badge-modern">
            <CheckCircle size={16} />
            <span>India's Largest Medical B2B Network</span>
          </div>
          <h1>
            Empowering Healthcare <br />
            <span>Supply Chain</span>
          </h1>
          <p>
            Connect with 15,000+ verified manufacturers and wholesalers. 
            Get the best quotes for premium medical equipment.
          </p>
          
          <div className="glass-search-container">
            <div className="search-pill">
              <div className="input-with-icon">
                <Search size={22} className="pill-icon" />
                <input 
                  type="text" 
                  placeholder="Try 'MRI Machine' or 'ECG'..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <div className="divider"></div>
              <div className="input-with-icon location">
                <MapPin size={22} className="pill-icon" />
                <input 
                  type="text" 
                  placeholder="Location" 
                  defaultValue="All India"
                />
              </div>
              <button className="pill-submit-btn" onClick={handleSearch}>
                Get Free Quotes
              </button>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>50k+</strong>
              <span>Equipments</span>
            </div>
            <div className="stat-item">
              <strong>12k+</strong>
              <span>Verified Sellers</span>
            </div>
            <div className="stat-item">
              <strong>24h</strong>
              <span>Avg. Quote Time</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
