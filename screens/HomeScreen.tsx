import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, User } from '../types';
import ChatBubble from '../components/ChatBubble';
import LoadingSpinner from '../components/LoadingSpinner';
import PaperAirplaneIcon from '../components/icons/PaperAirplaneIcon';
import { getTravelRecommendation, generateImageAndDescription, ImageResponse } from '../services/geminiService';

interface HomeScreenProps {
  user: User;
  onSaveMessage: (message: ChatMessage) => void;
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ user, onSaveMessage, messages, setMessages }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const currentInput = input;
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: currentInput,
    };
    
    const updatedHistory = [...messages, userMessage];
    setMessages(updatedHistory);
    setInput('');
    setIsLoading(true);

    try {
      const isImageRequest = /imagen|foto|muéstrame|visualiza/i.test(currentInput);
      let modelMessage: ChatMessage;

      if (isImageRequest) {
        const response = await generateImageAndDescription(currentInput);
        if (typeof response === 'string') {
          modelMessage = { id: (Date.now() + 1).toString(), role: 'model', text: response };
        } else {
          modelMessage = { id: (Date.now() + 1).toString(), role: 'model', text: response.text, imageUrl: response.imageUrl };
        }
      } else {
        const responseText = await getTravelRecommendation(updatedHistory);
        modelMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText };
      }
      
      setMessages(prev => [...prev, modelMessage]);

    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Lo siento, no pude procesar tu solicitud en este momento. Por favor, inténtalo de nuevo más tarde.",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F4F8F9]">
      <div className="p-4 border-b border-gray-200 bg-white">
        <h1 className="text-[30px] font-bold text-center text-[#119297]">Morro Travel</h1>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <ChatBubble 
            key={msg.id} 
            message={msg} 
            userInitial={user.name.charAt(0).toUpperCase()} 
            onSave={msg.role === 'model' && msg.id !== 'initial' ? onSaveMessage : undefined}
          />
        ))}
        {isLoading && (
            <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white bg-[#119297]">M</div>
                <div className="p-3 rounded-lg bg-white"><LoadingSpinner /></div>
            </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div className="p-4 bg-white border-t border-gray-200">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything about travel..."
            className="w-full p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#29AAE3] focus:shadow-lg transition-shadow bg-white text-[#0A2E2E] placeholder-[#54949c]"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="bg-[#119297] text-white p-3 rounded-full hover:bg-[#24ace3] disabled:bg-gray-300 transition-colors"
            disabled={isLoading || !input.trim()}
          >
            <PaperAirplaneIcon className="w-6 h-6" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default HomeScreen;