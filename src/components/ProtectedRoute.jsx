import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/* eslint-disable react/prop-types */
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();
    
    // If auth is still loading, maybe show nothing or a spinner
    // For now, we return null to avoid redirecting prematurely
    if (loading) {
        return <div>Loading...</div>; 
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
