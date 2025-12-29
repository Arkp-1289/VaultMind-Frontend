import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import PropTypes from 'prop-types';
import api from '../../api';

const UpdateVaultItem = ({ item, onUpdate, onCancel }) => {
    const { token } = useAuth();
    const [name, setName] = useState(item.name || "");
    const [password, setPassword] = useState(""); 
    const [masterKey, setMasterKey] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (name === "" || password === "" || masterKey === "") {
            setError("Please fill all the fields");
            return;
        }

        try {
            // await axios.put(`http://localhost:8080/user/vault/data`, {
            //     id: item.id || item._id,
            //     name: name,
            //     password: password,
            //     masterKey: masterKey
            // }, {
            //     headers: {
            //         Authorization: `Bearer ${token}`
            //     }
            // });

            await api.put("/user/vault/data",{
                id: item.id || item._id,
                name: name,
                password: password,
                masterKey: masterKey
            },{
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            if (onUpdate) onUpdate();
        } catch (err) {
            console.error("Error updating vault item:", err);
            setError("Failed to update vault item.");
        }
    };

    return (
        <div style={{ marginTop: '10px' }}>
            <h3 style={{ marginBottom: '1rem' }}>Update Vault Item</h3>
            {error && <p style={{ color: "var(--error-color)", marginBottom: '1rem' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    value={name} 
                    placeholder="name" 
                />
                <input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="new password" 
                />
                <input 
                    type="password" 
                    value={masterKey} 
                    onChange={(e) => setMasterKey(e.target.value)} 
                    placeholder="master key" 
                />
                <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
                    <button type="submit" className="btn-primary" style={{ flex: 1 }}>Save</button>
                    <button type="button" onClick={onCancel} className="btn-ghost" style={{ flex: 1 }}>Cancel</button>
                </div>
            </form>
        </div>
    );
};

UpdateVaultItem.propTypes = {
    item: PropTypes.object.isRequired,
    onUpdate: PropTypes.func,
    onCancel: PropTypes.func
};

export default UpdateVaultItem;

