import React from 'react';
import HomeIcon from './icons/HomeIcon';
import BookmarkIcon from './icons/BookmarkIcon';
import UserIcon from './icons/UserIcon';

type Tab = 'home' | 'saved' | 'profile';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', icon: HomeIcon, label: 'Home' },
    { id: 'saved', icon: BookmarkIcon, label: 'Saved' },
    { id: 'profile', icon: UserIcon, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 shadow-t-lg">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={`flex flex-col items-center justify-center w-full text-sm transition-colors duration-200 ${
                isActive ? 'text-[#119297]' : 'text-[#54949c] hover:text-[#24ace3]'
              }`}
            >
              <item.icon className="h-6 w-6" />
              <span className="mt-1 font-semibold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;