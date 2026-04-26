import { Link } from 'react-router-dom';
import { Activity, Microscope, Zap, Thermometer, Shield, Heart, Monitor, Syringe } from 'lucide-react';

const categories = [
  { id: 1, title: 'Imaging Systems', icon: <Activity size={32} />, desc: 'MRI, CT Scanners, X-Ray Machines & Ultrasound', path: '/search?q=imaging' },
  { id: 2, title: 'Laboratory', icon: <Microscope size={32} />, desc: 'Analyzers, Centrifuges & Clinical Microscopes', path: '/search?q=laboratory' },
  { id: 3, title: 'Life Support', icon: <Zap size={32} />, desc: 'Ventilators, Defibrillators & Oxygen Concentrators', path: '/search?q=support' },
  { id: 4, title: 'Diagnostics', icon: <Activity size={32} />, desc: 'Patient Monitors, ECG & Pulse Oximeters', path: '/search?q=diagnostics' },
  { id: 5, title: 'Surgical', icon: <Thermometer size={32} />, desc: 'OT Tables, Lights & Electrosurgical Units', path: '/search?q=surgical' },
  { id: 6, title: 'Hospital Care', icon: <Shield size={32} />, desc: 'ICU Beds, Dialysis Machines & Sterilizers', path: '/search?q=hospital' },
];

const CategoryGrid = () => {
  return (
    <section className="category-section">
      <div className="section-header">
        <h2>Premium <br /><span>Specialties</span></h2>
        <Link to="/search" className="view-all">Explore All Categories →</Link>
      </div>
      
      <div className="category-grid">
        {categories.map((category) => (
          <Link key={category.id} to={category.path} className="category-card">
            <div className="category-icon-wrapper">
              {category.icon}
            </div>
            <div className="category-info">
              <h3>{category.title}</h3>
              <p>{category.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
