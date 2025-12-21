import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '50vh'
      }}>
        <div style={{
          color: '#00d2ff',
          fontSize: '1.2rem'
        }}>
          Loading authentication...
        </div>
      </div>
    );
  }

  if (!user) {
    // Если пользователь не авторизован, перенаправляем на страницу входа
    return <Navigate to="/login" replace />;
  }

  // Если пользователь авторизован, показываем дочерний компонент
  return children;
};

export default ProtectedRoute;