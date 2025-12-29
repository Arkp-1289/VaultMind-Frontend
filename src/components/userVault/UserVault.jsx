import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../../context/AuthContext'
import axios from 'axios'
import AddVaultItem from './AddVaultItem'
import UpdateVaultItem from './UpdateVaultItem'
import DeleteVaultItem from './DeleteVaultItem'
import SetMasterKey from './SetMasterKey'
import api from '../../api' 

const UserVault = () => {
  const {token, user} =useAuth();
  const [vaultItems,setVaultItems] = useState([]);
  const [error,setError] = useState("");
  const[addVault,setAddVault] = useState(false);
  const [activeVaultItemId, setActiveVaultItemId] = useState(null);
  const [masterKey,setMasterKey] = useState("");
  const [revealedPasswords, setRevealedPasswords] = useState({});
  const [editingItemId, setEditingItemId] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchVaultItems = useCallback(async () => {
    setLoading(true);
    try {
      // const response = await axios.get("http://localhost:8080/user/vault/data", {
      //   headers: {
      //     Authorization: `Bearer ${token}`
      //   }
      // });
      const response = await api.get("/user/vault/data",{
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setVaultItems(response.data);
    } catch (err) {
      console.error("Error fetching vault items:", err);
      setError("Failed to fetch vault items.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleGetPassword = async (e, id) => {
    e.preventDefault();
    console.log("id: ",id);
    try {
      // const response = await axios.post(`http://localhost:8080/user/vault/data/${id}`, {
      //     masterKey: masterKey
      // }, {
      //   headers: {
      //     Authorization: `Bearer ${token}`
      //   }
      // });
      const response = await api.post(`/user/vault/data/${id}`,{
        masterKey: masterKey
      },{
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      console.log(response.data);
      setRevealedPasswords(prev => ({...prev, [id]: response.data}));
      setActiveVaultItemId(null);
      setMasterKey("");
    } catch (err) {
      console.error("Error fetching password:", err);
      setError("Failed to fetch password.");
    }
  };

  useEffect(()=>{
    if (token){
      fetchVaultItems();
    }
  },[token, fetchVaultItems])


  return (
    <>
    {user && user.id && user.hash ? (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Your Secure Vault</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => setAddVault(!addVault)} 
            className={addVault ? "btn-ghost" : "btn-primary"}
          >
            {addVault ? 'Close' : 'Add Vault Item'}
          </button>
        </div>
      </div>

      {addVault && (
        <div className="glass-card" style={{ marginBottom: '2rem' }}>
          <AddVaultItem onVaultAdded={() => window.location.reload()}/>
        </div>
      )}

      {error && <p style={{ color: "var(--error-color)", marginBottom: '1rem' }}>{error}</p>}
      
      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Fetching your secrets...</p>
        </div>
      ) : (
      <div className="grid-layout">
        {vaultItems.length > 0 ? (
          vaultItems.map((item, index) => (
            <div key={index} className="glass-card">
              {(editingItemId === (item.id || item._id)) ? (
                <UpdateVaultItem 
                  item={item} 
                  onUpdate={() => {
                    setEditingItemId(null);
                    window.location.reload();
                  }}
                  onCancel={() => setEditingItemId(null)}
                />
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.4rem', color: '#fff' }}>{item.name}</h3>
                      <p className="text-muted" style={{ fontSize: '0.8rem' }}>
                        Last Updated: {new Date(item.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <DeleteVaultItem itemId={item.id || item._id} onDelete={() => window.location.reload()} />
                  </div>
                  
                  {revealedPasswords[item.id || item._id] ? (
                    <div style={{ 
                      marginTop: '1rem', 
                      padding: '1.25rem', 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      borderRadius: '12px',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)'
                    }}>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Password</p>
                      <p style={{ 
                        fontSize: '1.3rem', 
                        fontWeight: '700', 
                        color: 'var(--success-color)',
                        fontFamily: 'monospace',
                        letterSpacing: '1px'
                      }}>
                        {revealedPasswords[item.id || item._id]}
                      </p>
                      <button 
                        onClick={() => setEditingItemId(item.id || item._id)} 
                        className="btn-ghost"
                        style={{ marginTop: '1.25rem', width: '100%', borderStyle: 'dashed' }}
                      >
                        Update Password
                      </button>
                    </div>
                  ) : (
                    <div style={{ marginTop: 'auto' }}>
                      {(activeVaultItemId === (item.id || item._id)) ? (
                        <form 
                          onSubmit={(e) => handleGetPassword(e, item.id || item._id)}
                          style={{ marginTop: '1rem' }}
                        >
                          <input 
                            type="password" 
                            placeholder="Master Key" 
                            value={masterKey} 
                            onChange={(e) => setMasterKey(e.target.value)} 
                          />
                          <div style={{ display: 'flex', gap: '10px' }}>
                            <button type="submit" className="btn-primary" style={{ flex: 1 }}>Submit</button>
                            <button 
                              type="button" 
                              onClick={() => setActiveVaultItemId(null)}
                              className="btn-ghost"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <button 
                          onClick={() => {
                            setActiveVaultItemId(item.id || item._id);
                            setMasterKey("");
                          }}
                          className="btn-primary"
                          style={{ width: '100%' }}
                        >
                          Get password
                        </button>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          ))
        ) : (
          <div className="glass-card" style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
            <p>No vault items found</p>
          </div>
        )}
      </div>
      )}
    </div>
    ) : (
      <SetMasterKey />
    )}
    </>
  );
}

export default UserVault