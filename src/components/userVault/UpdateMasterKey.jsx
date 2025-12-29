import React from 'react'
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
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
        console.log("oldKey: ",oldKey,newKey);
       try{
        // const res=await axios.post("http://localhost:8080/user/vault/update/key",

        //     {
        //             oldKey:oldKey,
        //             newKey:newKey
        //     },
        //        {
        //         headers: {
        //             Authorization: `Bearer ${token}`
        //         }
        //     }
        // );

        const res=await api.post("/user/vault/update/key",{
            oldKey:oldKey,
            newKey:newKey
        },{
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        console.log("updated");
        setError("");
        console.log("update master key: res: "+res.data);
        navigate('/home')
    
    } catch (error) {
        console.log("Failed to update key : "+error);
        setError("Failed to update key: ");
        console.log("update master key: error: "+error);
  
     }
     console.log("error")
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