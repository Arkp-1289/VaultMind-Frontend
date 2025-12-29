import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import axios from 'axios'
import api from '../../api'

const SetMasterKey = () => {

    const [masterKey,setMasterKey] = useState("");
    const [confirmMasterKey,setConfirmMasterKey] = useState("");
    const [error,setError] = useState(false);  
    const navigate = useNavigate();
    const {token,user, updateUser} = useAuth();

    const handleSubmit = async(e) => {
        e.preventDefault();
        if(masterKey==confirmMasterKey){
            setError(null)
        //     const res= await axios.post("http://localhost:8080/user/vault/reset/key",{
        //         masterKey: masterKey
        //     },
        //     {
        //         headers:
        //         {
        //             Authorization: `Bearer ${token}`
        //         }            
        //     }
        // )
        const res= await api.post("/user/vault/reset/key",{
            masterKey: masterKey
        },
        {
            headers:
            {
                Authorization: `Bearer ${token}`
            }            
        })
        const updatedUser = { ...user, hash: res.data };
        updateUser(updatedUser);
            console.log(res.data);
            navigate("/user-vault");
            setError("Login successful"); 
        } else{
            setError("Passwords do not match")
        }
    }
  return (
    <div className="auth-container">
      <div className="glass-card auth-card">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Set Your Master Key</h2>    
    
        {error && <p style={{ color: "var(--error-color)", marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
          <input 
            type="password"  
            onChange={(e)=>setMasterKey(e.target.value)} 
            placeholder="New Master Key" 
            required
          />
          <input 
            type="password" 
            onChange={(e)=>setConfirmMasterKey(e.target.value)} 
            placeholder="Confirm Master Key" 
            required
          />
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            Set Master Key
          </button>
        </form>
      </div>
    </div>
  )
}

export default SetMasterKey