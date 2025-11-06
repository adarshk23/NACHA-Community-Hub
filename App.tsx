
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import useAuth from './hooks/useAuth';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Feed from './components/Feed';
import AdminPortal from './components/AdminPortal';
import UserSettings from './components/UserSettings';
import DeploymentInfo from './components/DeploymentInfo';

const ProtectedRoute: React.FC<{ children: React.ReactElement; adminOnly?: boolean }> = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (adminOnly && user.role !== 'admin') {
     return <Navigate to="/" replace />;
  }

  return children;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <div className="w-full max-w-lg mx-auto bg-gray-800 min-h-screen shadow-2xl shadow-black/50">
        <HashRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/" element={<ProtectedRoute><Feed /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><UserSettings /></ProtectedRoute>} />
            <Route path="/deployment" element={<ProtectedRoute><DeploymentInfo /></ProtectedRoute>} />
            <Route path="/admin" element={
              <ProtectedRoute adminOnly={true}>
                <AdminPortal />
              </ProtectedRoute>
            } />
          </Routes>
        </HashRouter>
      </div>
    </AuthProvider>
  );
};

export default App;
