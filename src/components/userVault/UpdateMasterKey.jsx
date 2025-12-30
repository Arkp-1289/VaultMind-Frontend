import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

const UpdateMasterKey = () => {
    const {token} = useAuth();
    const [oldKey,setOldKey] = useState('');
    const [newKey,setNewKey] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();


    const handleUpdateKey=async(e)=>{
        e.preventDefault();
       try{
        await api.post("/user/vault/update/key",{
            oldKey:oldKey,
            newKey:newKey
        },{
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setError("");
        navigate('/home')
    
    } catch (error) {
        setError("Failed to update key: ");
  
     }
    }
    
  return (
    <>
    <div className='auth-container'>
     <div className="glass-card auth-card">
    {error!="" && <p style={{ color: "var(--error-color)", marginBottom: '1rem' }}>{error}</p>}
    <form onSubmit={handleUpdateKey}>
        <label htmlFor="oldKey">Old Key:</label>
        <input type="password" id="oldKey"  onChange={(e)=>setOldKey(e.target.value)} name="oldKey" />
        <label htmlFor="newKey">New Key:</label>
        <input type="password" id="newKey" onChange={(e)=>setNewKey(e.target.value)} name="newKey" />
        <button type="submit">Update Key</button>
    </form>
    </div>
    </div>
    </>  
  )
}

export default UpdateMasterKey