import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import PropTypes from 'prop-types';
import api from '../../api'

const DeleteVaultItem = ({ itemId, onDelete }) => {
    const { token } = useAuth();

    const handleDelete = async (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        try {
            // await axios.delete(`http://localhost:8080/user/vault/delete`, {
            //     data: { id: itemId },
            //     headers: {
            //         Authorization: `Bearer ${token}`
            //     }
            // });
            await api.delete("/user/vault/delete/",{
                data: { id: itemId },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            if (onDelete) {
                onDelete();
            }
        } catch (err) {
            console.error("Error deleting vault item:", err);
            alert(`Failed to delete item: ${err.response?.data || err.message}`);
        }
    };

    return (
        <button onClick={(e) => handleDelete(e)} className="btn-danger">
            Delete
        </button>
    );
};

DeleteVaultItem.propTypes = {
    itemId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    onDelete: PropTypes.func
};

export default DeleteVaultItem;

