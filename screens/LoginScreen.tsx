import React from 'react';
import AppleLogoIcon from '../components/icons/AppleLogoIcon';
import GoogleLogoIcon from '../components/icons/GoogleLogoIcon';
import { User } from '../types';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const handleGoogleLogin = () => {
    // In a real app, this would involve a Google OAuth flow.
    // Here we simulate a successful login for a user named "Javier".
    const mockUser: User = {
      id: 'google-12345',
      name: 'Javier',
      email: 'javier@example.com',
    };
    onLogin(mockUser);
  };
  
  const handleAppleLogin = () => {
     // Simulate Apple login
    const mockUser: User = {
      id: 'apple-67890',
      name: 'Alex',
      email: 'alex@example.com',
    };
    onLogin(mockUser);
  }

  return (
    <div className="flex flex-col h-screen bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/720/1280?image=1060')" }}>
      <div className="flex flex-col flex-grow justify-end items-center text-white bg-black bg-opacity-40 p-8">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold tracking-tight">Morro Travel</h1>
          <p className="mt-2 text-lg opacity-90">Your AI-powered travel companion.</p>
        </div>
        
        <div className="w-full max-w-xs space-y-4">
          <button 
            onClick={handleGoogleLogin} 
            className="w-full bg-white text-gray-800 font-bold py-3 px-4 rounded-lg flex items-center justify-center shadow-md hover:bg-gray-100 transition-all duration-200 text-[16px]"
          >
            <GoogleLogoIcon className="w-6 h-6 mr-3"/>
            Continue with Google
          </button>
          <button 
            onClick={handleAppleLogin} 
            className="w-full bg-black text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center shadow-md hover:bg-gray-800 transition-all duration-200 text-[16px]"
          >
            <AppleLogoIcon className="w-6 h-6 mr-3"/>
            Continue with Apple
          </button>
        </div>
        
        <p className="text-xs text-center mt-8 opacity-70">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;