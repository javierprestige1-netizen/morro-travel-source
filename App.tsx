import React, { useState, useEffect } from 'react';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import BottomNav from './components/BottomNav';
import { User, ChatMessage } from './types';
import SavedScreen from './screens/SavedScreen';
import ProfileScreen from './screens/ProfileScreen';
import Toast from './components/Toast';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeScreen, setActiveScreen] = useState<'home' | 'saved' | 'profile'>('home');
  const [savedMessages, setSavedMessages] = useState<ChatMessage[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as 'success' | 'error' });

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  useEffect(() => {
    if (currentUser && messages.length === 0) {
      setMessages([
        {
          id: 'initial',
          role: 'model',
          text: `¡Bienvenido, ${currentUser.name}! ¿A dónde quieres ir hoy?`
        }
      ]);
    }
  }, [currentUser]);

  const handleSaveMessage = (messageToSave: ChatMessage) => {
    setSavedMessages((prev) => {
      // Prevent saving the same message twice
      if (prev.find((msg) => msg.id === messageToSave.id)) {
        setToast({ show: true, message: "¡Ya está en tus favoritos!", type: 'success' });
        return prev;
      }
      setToast({ show: true, message: "Guardado en Favoritos!", type: 'success' });
      return [...prev, messageToSave];
    });
  };
  
  const handleCloseToast = () => {
    setToast({ ...toast, show: false });
  };


  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen user={currentUser} onSaveMessage={handleSaveMessage} messages={messages} setMessages={setMessages} />;
      case 'saved':
        return <SavedScreen savedItems={savedMessages} />;
      case 'profile':
        return <ProfileScreen user={currentUser} />;
      default:
        return <HomeScreen user={currentUser} onSaveMessage={handleSaveMessage} messages={messages} setMessages={setMessages} />;
    }
  };

  return (
    <div className="min-h-screen font-sans antialiased text-gray-800 bg-[#F4F8F9]">
      <div className="max-w-md mx-auto h-screen flex flex-col bg-[#F4F8F9] shadow-lg relative">
        <main className="flex-1 overflow-y-auto pb-16">
          {renderScreen()}
        </main>
        <BottomNav activeTab={activeScreen} setActiveTab={setActiveScreen} />
      </div>
       <Toast 
          message={toast.message} 
          show={toast.show} 
          onClose={handleCloseToast}
          type={toast.type} 
        />
    </div>
  );
};

export default App;