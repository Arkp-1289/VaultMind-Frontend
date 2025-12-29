import { useState } from 'react'
import axios from 'axios'
import { useAuth } from '../../context/AuthContext'
import PropTypes from 'prop-types'
import api from '../../api'

const AddVaultItem = ({ onVaultAdded }) => {
    const [name,setName] = useState("");
    const [password,setPassword] = useState("");
    const [masterKey,setMasterKey] = useState("");
    const [error,setError] = useState("");
    const {token} = useAuth();

    const handleSubmit = async(e)=>{
        e.preventDefault();
        if (name!="" && password!="" && masterKey!=""){
            try {
                // const res = await axios.post("http://localhost:8080/user/vault/data", {
                //     name: name,
                //     password: password,
                //     masterKey: masterKey
                // }, {
                //     headers: {
                //         Authorization: `Bearer ${token}`            
                //     }            
                // }) ;
                const res= await api.post("/user/vault/data",{
                    name: name,
                    password: password,
                    masterKey: masterKey
                },{
                    headers: {
                        Authorization: `Bearer ${token}`            
                    }            
                }) ;
                console.log(res.data);
                if (onVaultAdded) onVaultAdded(); // Notify parent
                setName("");
                setPassword("");
                setMasterKey("");
                setError("");
            } catch (err) {
                console.error("Error adding vault item:", err);
                setError("Failed to add vault item.");
            }
        } else {
            setError("Please fill all the fields");
        }
    }

  return (
    <>
    {error && <p style={{ color: "red" }}>{error}</p>}
    <form onSubmit={handleSubmit}>
        <input type="text" value={name} placeholder="name" onChange={(e)=>setName(e.target.value)} />
        <input type="text" value={password} placeholder="password" onChange={(e)=>setPassword(e.target.value)} />
        <input type="password" value={masterKey} placeholder="master key" onChange={(e)=>setMasterKey(e.target.value)} />
        <button type="submit">Add</button>
    </form>
    </>
  )
}

AddVaultItem.propTypes = {
    onVaultAdded: PropTypes.func
};

export default AddVaultItem ;