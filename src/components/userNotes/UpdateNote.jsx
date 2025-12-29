import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import PropTypes from 'prop-types';
import api from '../../api'

const UpdateNote = ({ note, onUpdate, onCancel }) => {
    const { token } = useAuth();
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // await axios.put(`http://localhost:8080/user/notes`, {
            //     id: note.id || note._id,
            //     title,
            //     content
            // }, {
            //     headers: {
            //         Authorization: `Bearer ${token}`
            //     }
            // });
            await api.put("/user/notes",{
                id: note.id || note._id,
                title,
                content
            },
            {
              headers:{
                Authorization: `Bearer ${token}`
              }
            })
            onUpdate();
        } catch (err) {
            console.error("Error updating note:", err);
            setError("Failed to update note.");
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginTop: '10px' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Update Note</h3>
            {error && <p style={{ color: 'var(--error-color)', marginBottom: '1rem' }}>{error}</p>}
            
            <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
                required
            />
            <textarea 
                value={content} 
                onChange={(e) => setContent(e.target.value)}
                placeholder="Content"
                style={{ 
                    width: '100%', 
                    minHeight: '120px', 
                    background: 'rgba(15, 23, 42, 0.6)', 
                    border: '1px solid var(--glass-border)', 
                    color: 'white', 
                    padding: '0.75rem', 
                    borderRadius: '8px',
                    marginBottom: '0.75rem',
                    fontFamily: 'inherit'
                }}
                required
            />
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Save</button>
                <button type="button" onClick={onCancel} className="btn-ghost" style={{ flex: 1 }}>Cancel</button>
            </div>
        </form>
    );
};

UpdateNote.propTypes = {
    note: PropTypes.object.isRequired,
    onUpdate: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired
};

export default UpdateNote;

