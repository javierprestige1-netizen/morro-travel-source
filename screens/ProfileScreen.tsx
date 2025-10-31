import React from 'react';
import { User } from '../types';

interface ProfileScreenProps {
  user: User;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user }) => {
  const handleLogout = () => {
    // In a real app, this would clear tokens and redirect.
    // For this simulation, we just reload the page to go back to the LoginScreen.
    window.location.reload();
  };

  return (
    <div className="flex flex-col h-full bg-[#F4F8F9]">
      <div className="flex-1 p-6 flex flex-col items-center">
        {/* Logo has been removed to avoid base64 issues, will be replaced by an asset */}
        <div className="w-24 h-24 rounded-full bg-[#29AAE3] flex items-center justify-center text-white text-4xl font-bold mb-4 ring-4 ring-[#119297]/20">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h2 className="text-[22px] font-bold text-[#0A2E2E] mt-2">{user.name}</h2>
        <p className="text-[14px] text-[#54949c]">{user.email}</p>

        <div className="w-full mt-10">
          <h3 className="text-[18px] font-bold text-[#0A2E2E] mb-3 px-1">Settings</h3>
          <div className="space-y-2">
            <button className="w-full text-left p-3 bg-white hover:bg-gray-100 rounded-lg transition-colors text-[#0A2E2E] border border-gray-200 text-[16px]">
              Account Settings
            </button>
            <button className="w-full text-left p-3 bg-white hover:bg-gray-100 rounded-lg transition-colors text-[#0A2E2E] border border-gray-200 text-[16px]">
              Help & Support
            </button>
          </div>
        </div>

        <div className="mt-auto w-full pt-6 sticky bottom-6 px-6">
          <button
            className="w-full bg-[#D9534F] text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D9534F] transition-all duration-200 text-[16px] shadow-lg"
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;