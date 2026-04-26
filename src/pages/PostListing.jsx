import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/useAuthStore';
import { ShieldAlert } from 'lucide-react';
import Header from '../components/Header';
import './PostListing.css';

const PostListing = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');
  const { profile } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!editId);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    category_id: '',
    condition: 'new',
    price: '',
    location: '',
    description: '',
    images: [] // Updated to support multiple images
  });

  const [isVerified, setIsVerified] = useState(profile?.is_verified || false);

  useEffect(() => {
    if (!profile || profile.role !== 'seller') {
      alert('You must be logged in as a Seller to post or edit a listing.');
      navigate('/login');
      return;
    }

    // Force re-fetch verification status to avoid stale global state
    const checkVerification = async () => {
      const { data } = await supabase
        .from('profiles')
        .select('is_verified')
        .eq('id', profile.id)
        .single();
        
      if (data) {
        setIsVerified(data.is_verified);
        // Also optionally update the global store if needed
        useAuthStore.setState((state) => ({
          profile: { ...state.profile, is_verified: data.is_verified }
        }));
      }
    };
    
    checkVerification();
  }, [profile, navigate]);

  useEffect(() => {
    if (!editId) return;

    const fetchListingToEdit = async () => {
      setFetching(true);
      const { data, error } = await supabase
        .from('equipment_listings')
        .select('*')
        .eq('id', editId)
        .single();

      if (!error && data) {
        setFormData({
          title: data.title,
          category_id: data.category_id,
          condition: data.condition,
          price: data.price,
          location: data.location,
          description: data.description,
          images: data.images || []
        });
      }
      setFetching(false);
    };

    fetchListingToEdit();
  }, [editId]);

  useEffect(() => {
    // Fetch categories on load
    const fetchCategories = async () => {
      const { data, error } = await supabase.from('categories').select('*');
      if (!error && data) {
        setCategories(data);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Fallback categories in case Supabase fetch fails
  const FALLBACK_CATEGORIES = [
    { id: '11111111-1111-1111-1111-111111111111', name: 'MRI Machines' },
    { id: '22222222-2222-2222-2222-222222222222', name: 'X-Ray Systems' },
    { id: '33333333-3333-3333-3333-333333333333', name: 'Ultrasound' }
  ];

  const displayCategories = categories.length > 0 ? categories : FALLBACK_CATEGORIES;

  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleMultipleFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleMultipleFiles(e.target.files);
    }
  };

  const handleMultipleFiles = async (fileList) => {
    const filesArray = Array.from(fileList).filter(file => file.type.startsWith('image/'));
    
    if (filesArray.length === 0) {
      alert('Please upload valid image files.');
      return;
    }

    const newImages = await Promise.all(
      filesArray.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (event) => resolve(event.target.result);
          reader.readAsDataURL(file);
        });
      })
    );

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...newImages]
    }));
  };

  const removeImage = (indexToRemove, e) => {
    e.stopPropagation();
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const listingData = {
      seller_id: profile.id,
      title: formData.title,
      category_id: formData.category_id || null,
      condition: formData.condition,
      price: formData.price ? parseFloat(formData.price) : null,
      location: formData.location,
      description: formData.description,
      status: 'active',
      images: formData.images,
    };

    let result;
    if (editId) {
      result = await supabase
        .from('equipment_listings')
        .update(listingData)
        .eq('id', editId);
    } else {
      result = await supabase
        .from('equipment_listings')
        .insert([listingData]);
    }

    const { error } = result;

    setLoading(false);

    if (error) {
      alert('Error saving listing: ' + error.message);
    } else {
      alert(editId ? 'Listing updated successfully!' : 'Listing posted successfully!');
      navigate('/dashboard/my-listings');
    }
  };

  if (profile && profile.role === 'seller' && !isVerified) {
    return (
      <>
        <Header />
        <div className="post-listing-container" style={{ textAlign: 'center', padding: '5rem 2rem' }}>
          <ShieldAlert size={64} color="#f59e0b" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '2rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Verification Required</h2>
          <p style={{ color: 'var(--text-body)', fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
            To maintain a high-quality B2B marketplace, we require all sellers to complete their KYC verification before listing products.
          </p>
          <Link to="/dashboard/kyc" className="submit-btn" style={{ display: 'inline-block', textDecoration: 'none' }}>
            Complete KYC Verification
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="post-listing-container">
      <div className="post-listing-header">
        <h1>{editId ? 'Edit Your Equipment' : 'Post Equipment for Sale'}</h1>
        <p>{editId ? 'Update your listing details to attract more buyers.' : 'List your medical equipment to thousands of verified buyers.'}</p>
      </div>

      {fetching ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Loading listing data...</div>
      ) : (
        <form className="post-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Listing Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            required
            placeholder="e.g. GE Optima MR360 1.5T"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category_id">Category</label>
            <select
              id="category_id"
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              {displayCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="condition">Condition *</label>
            <select
              id="condition"
              name="condition"
              value={formData.condition}
              onChange={handleChange}
            >
              <option value="new">New</option>
              <option value="used">Used</option>
              <option value="refurbished">Refurbished</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Asking Price (₹)</label>
            <input
              type="number"
              id="price"
              name="price"
              placeholder="e.g. 5000000"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              required
              placeholder="e.g. Mumbai, Maharashtra"
              value={formData.location}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Detailed Description</label>
          <textarea
            id="description"
            name="description"
            rows="5"
            placeholder="Provide specifications, usage history, warranty details, etc."
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="form-group">
          <label>Equipment Photos</label>
          <div 
            className={`image-upload-area ${isDragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('fileInput').click()}
          >
            <div className="upload-prompt">
              <div style={{ fontSize: '2.5rem', color: 'var(--primary-color)' }}>📸</div>
              <p style={{ margin: '0.5rem 0', fontWeight: '700', color: 'var(--text-main)', fontSize: '1.1rem' }}>
                Click or drag images here
              </p>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Upload multiple high-quality photos to attract more buyers.
              </span>
            </div>
            
            <input 
              type="file" 
              id="fileInput" 
              accept="image/*" 
              multiple
              style={{ display: 'none' }} 
              onChange={handleFileSelect}
            />
          </div>

          {formData.images.length > 0 && (
            <div className="image-preview-grid">
              {formData.images.map((img, idx) => (
                <div key={idx} className="image-preview-item">
                  <img src={img} alt={`Preview ${idx + 1}`} />
                  <button 
                    type="button" 
                    className="remove-image-btn" 
                    onClick={(e) => removeImage(idx, e)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Saving...' : (editId ? 'Update Listing' : 'Post Listing')}
        </button>
      </form>
      )}
    </div>
    </>
  );
};

export default PostListing;
