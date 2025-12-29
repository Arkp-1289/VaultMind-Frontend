import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
 import api from '../../api'

const UpdateProfile = () => {
  const [profile, setProfile] = useState({ profileId: '', name: '', email: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();
  
  const navigate = useNavigate();


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // const res = await axios.get("http://localhost:8080/user/profile", {
        //   headers: { Authorization: `Bearer ${token}` }
        // });
        const res = await api.get("/user/profile",{
          headers:{
            Authorization: `Bearer ${token}`
          }
        })
        setProfile(res.data);
      } catch (err) {
        console.error("Failed to fetch profile", err);
      }
    };
    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (!profile.phone || profile.phone.length !== 10 || !/^\d+$/.test(profile.phone)) {
      setError("Phone number must be exactly 10 digits");
      setLoading(false);
      return;
    }

    try {
      // await axios.put("http://localhost:8080/user/profile", 
      //   {
      //     profileId: profile.profileId,
      //     name: profile.name,
      //     email: profile.email,
      //     phone: profile.phone
      //   },
      //       {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      await api.put("/user/profile",{
        profileId: profile.profileId,
        name: profile.name,
        email: profile.email,
        phone: profile.phone
      },{
        headers:{
          Authorization: `Bearer ${token}`
        }
      })
      navigate('/view-profile');
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="glass-card" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h1 className="brand-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>Update Profile</h1>
        
        {error && <p style={{ color: "var(--error-color)", marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Name</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              disabled // Email usually shouldn't be changeable if it's the unique identifier
            />
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Phone</label>
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="Your Phone Number"
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              type="button" 
              className="btn-ghost" 
              onClick={() => navigate('/view-profile')}
              style={{ flex: 1 }}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-primary" 
              disabled={loading}
              style={{ flex: 1 }}
            >
              {loading ? 'Updating...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;
