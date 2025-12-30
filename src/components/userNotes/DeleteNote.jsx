import { useAuth } from '../../context/AuthContext';
import PropTypes from 'prop-types';
import api from '../../api'

const DeleteNote = ({ noteId, onDelete }) => {
    const { token } = useAuth();

    const handleDelete = async () => {
        try {
         await api.delete(`/user/notes/${noteId}`,{
          headers:{
            Authorization: `Bearer ${token}`
          }
        })
            onDelete();
        } catch (err) {
            alert("Failed to delete note.");
        }
    };

    return (
        <button onClick={handleDelete} className="btn-danger" style={{ flex: 1 }}>
            Delete
        </button>
    );
};

DeleteNote.propTypes = {
    noteId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    onDelete: PropTypes.func.isRequired
};

export default DeleteNote;

