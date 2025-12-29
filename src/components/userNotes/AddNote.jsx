import { useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import PropTypes from "prop-types";
import api from '../../api'

const AddNote = ({ onNoteAdded }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState(null);
  const { token } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title === "" || content === "") {
      setError("Please fill all the fields")
    } else {
      try {
        // await axios.post("http://localhost:8080/user/notes", {
        //   title: title,
        //   content: content
        // }, {
        //   headers: {
        //     Authorization: `Bearer ${token}`
        //   }
        // })
        await api.post("/user/notes",{
            title:title,
            content:content
        },{
          headers:{
            Authorization: `Bearer ${token}`
          }
        })
        setError(null)
        if (onNoteAdded) onNoteAdded();
        setContent("")
        setTitle("")
      } catch (err) {
        console.error("Error adding note:", err);
        setError("Failed to add note.");
      }
    }
  };

  return (
    <div>
      <h3 style={{ marginBottom: '1.5rem' }}>Add New Note</h3>
      {error && <p style={{ color: 'var(--error-color)', marginBottom: '1rem' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          value={title}
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="Note Title" 
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)} 
          placeholder="Note Content"
          className="glass-input"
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
        />
        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
          Add Note
        </button>
      </form>
    </div>
  )
}

AddNote.propTypes = {
  onNoteAdded: PropTypes.func
};

export default AddNote;
