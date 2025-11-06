
import React from 'react';
import { LogOut, User as UserIcon, Shield } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout';

const UserSettings: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null; 
  }

  return (
    <Layout>
      <div className="p-4">
        <div className="flex flex-col items-center mt-4 mb-8">
          <img src={user.avatarUrl} alt="User Avatar" className="w-24 h-24 rounded-full object-cover border-4 border-orange-500 shadow-lg mb-4" />
          <h2 className="text-2xl font-bold text-gray-100">{user.name}</h2>
          <p className="text-gray-400">{user.email}</p>
          {user.role === 'admin' && (
             <div className="mt-2 flex items-center gap-2 bg-green-900/50 text-green-300 text-xs font-semibold px-3 py-1 rounded-full">
                <Shield size={14}/>
                <span>Administrator</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
           <button className="w-full text-left flex items-center gap-3 p-3 bg-gray-800 rounded-lg shadow-sm border border-gray-700 hover:bg-gray-700/50 transition-colors">
              <UserIcon size={20} className="text-gray-400" />
              <span className="font-medium text-gray-100">Edit Profile</span>
            </button>
           <button onClick={handleLogout} className="w-full text-left flex items-center gap-3 p-3 bg-gray-800 rounded-lg shadow-sm border border-gray-700 hover:bg-gray-700/50 transition-colors text-red-500">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default UserSettings;