
import React from 'react';
import useAuth from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const GoogleIcon = () => (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.804 9.692C34.522 5.92 29.582 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.843-5.348C34.522 5.92 29.582 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path>
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path>
        <path fill="#1976D2" d="M43.611 20.083H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C44.438 36.338 48 30.886 48 24c0-4.559-1.526-8.75-4.144-12.215l-6.246 4.928C39.099 18.253 41.527 20 42 20h1.611z"></path>
    </svg>
);

const PasskeyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-2">
        <path d="M14 10h.01"></path>
        <path d="M10 10h.01"></path>
        <path d="M10 14h.01"></path>
        <path d="M14 14h.01"></path>
        <path d="M18 14h.01"></path>
        <path d="M6 14h.01"></path>
        <path d="M6 18h.01"></path>
        <path d="M10 18h.01"></path>
        <path d="M14 18h.01"></path>
        <path d="M18 18h.01"></path>
        <path d="M6 10h.01"></path>
        <path d="M18 10h.01"></path>
        <path d="M12 2a2 2 0 0 0-2 2v2a2 2 0 0 0 4 0V4a2 2 0 0 0-2-2Z"></path>
        <path d="M8.5 10a5.5 5.5 0 1 0 7 5.196V20a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-4.804A5.5 5.5 0 0 0 8.5 10Z"></path>
    </svg>
);


const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: 'user' | 'admin') => {
    login(role);
    navigate('/');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-black p-6">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-4xl font-bold text-orange-600 mb-2">NACHA Hub</h1>
        <p className="text-gray-400 mb-8">Connecting the Chhattisgarh NRI Community</p>
        
        <div className="space-y-4">
          <button onClick={() => handleLogin('user')} className="w-full flex items-center justify-center bg-gray-700 text-gray-100 font-medium py-3 px-4 rounded-lg shadow-md hover:shadow-lg hover:bg-gray-600 transition-all duration-300 border border-gray-600">
            <GoogleIcon />
            Sign in with Google
          </button>
          <button onClick={() => handleLogin('user')} className="w-full flex items-center justify-center bg-gray-800 text-white font-medium py-3 px-4 rounded-lg shadow-md hover:shadow-lg hover:bg-gray-700 transition-all duration-300">
            <PasskeyIcon />
            Sign in with Passkey
          </button>
        </div>

        <div className="mt-8 text-center text-sm text-gray-400">
          <p>
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold text-orange-600 hover:underline">
              Sign Up
            </Link>
          </p>
        </div>

        <div className="mt-6 border-t border-gray-700 pt-6 text-sm text-gray-400">
            <p>For demonstration purposes:</p>
            <button onClick={() => handleLogin('admin')} className="mt-2 text-orange-600 hover:underline font-semibold">
                Login as Admin
            </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
