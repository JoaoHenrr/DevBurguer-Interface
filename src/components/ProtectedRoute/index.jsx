import { Navigate, Outlet } from 'react-router-dom';
import { useUser } from '../../hooks/UserContext';

export function ProtectedRoute({ isAdminRoute = false }) {
    const { userInfo, loading } = useUser();

    if (loading) {
        return null;
    }

    if (!userInfo?.token) {
        return <Navigate to="/login" replace />;
    }

    if (isAdminRoute && !userInfo.admin) {
        return <Navigate to="/home" replace />;
    }

    return <Outlet />;
}