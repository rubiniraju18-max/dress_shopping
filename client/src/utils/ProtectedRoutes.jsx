import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export const PrivateRoute = ({ children }) => {
  const { token } = useSelector(state => state.auth);

  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
};

export const ProtectedAdminRoute = ({ children }) => {
  const { user, token } = useSelector(state => state.auth);

  if (!token || user?.role !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
};
