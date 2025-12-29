import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import AddNote from './AddNote';
import UpdateNote from './UpdateNote';
import DeleteNote from './DeleteNote';
import api from '../../api'

const UserNotes = () => {
  const { token } = useAuth();
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState('');
  const [clicked, setClicked] = useState(false);
  
  
  // State for editing
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      // const response = await axios.get("http://localhost:8080/user/notes", {
      //   headers: {
      //     Authorization: `Bearer ${token}`
      //   }
      // });
      const response = await api.get("/user/notes",{
          headers:{
            Authorization: `Bearer ${token}`
          }
        })
      setNotes(response.data);
    } catch (err) {
      console.error("Error fetching notes:", err);
      setError("Failed to fetch notes.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchNotes();
    }
  }, [token, fetchNotes]);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>User Notes</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => setClicked(!clicked)} 
            className={clicked ? "btn-ghost" : "btn-primary"}
          >
            {clicked ? 'Close' : 'Add Note'}
          </button>
        </div>
      </div>

      {clicked && (
        <div className="glass-card" style={{ marginBottom: '2rem' }}>
          <AddNote onNoteAdded={() => window.location.reload()} />
        </div>
      )}

      {error && <p style={{ color: 'var(--error-color)', marginBottom: '1rem' }}>{error}</p>}

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading your notes...</p>
        </div>
      ) : (
      <div className="grid-layout">
        {notes.length > 0 ? (
          notes.map((note, index) => (
            <div key={index} className="glass-card">
              {(editingNoteId === note.id || editingNoteId === note._id) ? (
                <UpdateNote 
                  note={note} 
                  onUpdate={() => {
                    setEditingNoteId(null);
                    window.location.reload();
                  }}
                  onCancel={() => setEditingNoteId(null)}
                />
              ) : (
                <>
                  <h3>{note.title}</h3>
                  <p className="text-muted" style={{ 
                    marginBottom: '1.5rem', 
                    whiteSpace: 'pre-wrap',
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    color: 'rgba(248, 250, 252, 0.8)'
                  }}>
                    {note.content}
                  </p>
                  <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                    <button 
                      onClick={() => setEditingNoteId(note.id || note._id)} 
                      className="btn-ghost"
                      style={{ flex: 1 }}
                    >
                      Update
                    </button>
                    <DeleteNote noteId={note.id || note._id} onDelete={() => window.location.reload()} />
                  </div>
                </>
              )}
            </div>
          ))
        ) : (
          <div className="glass-card" style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
            <p>No notes found ☹️</p>
          </div>
        )}
      </div>
      )}
    </div>
  );
};

export default UserNotes;
