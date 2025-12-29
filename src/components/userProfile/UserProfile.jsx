import React, { useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { useState ,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api'

const UserProfile = () => {

  const [profile,setProfile] = useState(null);
  const [error,setError] = useState('');

  const {token} = useAuth();
  const navigate = useNavigate();

  const handleGetProfile=useCallback(async()=>{
    try{
    //   const res=await axios.get("http://localhost:8080/user/profile",
    //   {
    //     headers: {
    //       Authorization: `Bearer ${token}`
    //     }
    //   }
    // );
    const res=await api.get("/user/profile",{
      headers:{
        Authorization: `Bearer ${token}`
      }
    })
    console.log("get profile: ", res.data);
    setError("");
    setProfile(res.data);
    } catch (error) {
       setProfile(null);
      console.log("Failed to get profile: "+error);
      setError("Failed to get profile");
      }
  },[token])

  useEffect(() => {
    handleGetProfile();
  },[token,handleGetProfile]);

  if (!profile && !error) {
    return (
      <div className="container">
        <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {profile ? (
      <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 className="brand-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>User Profile</h1>
        
        {error && <p style={{ color: "var(--error-color)", marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
        
        <div style={{ marginBottom: '2rem' }}>
          <p style={{ marginBottom: '0.5rem' }}><strong>Name:</strong> {profile.name}</p>
          <p style={{ marginBottom: '0.5rem' }}><strong>Email:</strong> {profile.email}</p>
          <p style={{ marginBottom: '1rem' }}><strong>Phone:</strong> {profile.phone}</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button 
            className="btn-primary" 
            onClick={() => navigate('/update-profile')}
            style={{ width: '100%' }}
          >
            Update Profile
          </button>
        </div>
      </div>  
      ) : (
        <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
           {error ? (
            <>
             <h3 style={{ color: "var(--error-color)", marginBottom: '1rem' }}>No Profile Found</h3>
             <p className="text-muted" style={{ marginBottom: '1.5rem' }}>It seems you haven&apos;t set up your profile yet.</p>
             <button className="btn-primary" onClick={() => navigate('/add-profile')} style={{ width: '100%' }}>
               Add Profile
             </button>
            </>
           ) : (
             <p>Loading profile...</p>
           )}
        </div>
      )}
    </div>
  );
};

export default UserProfile;
