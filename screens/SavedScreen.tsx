import React from 'react';
import { ChatMessage } from '../types';
import SuitcaseIcon from '../components/icons/SuitcaseIcon';

interface SavedScreenProps {
  savedItems: ChatMessage[];
}

const SavedScreen: React.FC<SavedScreenProps> = ({ savedItems }) => {
  return (
    <div className="flex flex-col h-full bg-[#F4F8F9]">
      <div className="p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
        <h1 className="text-[30px] font-bold text-center text-[#119297]">Saved Items</h1>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {savedItems.length === 0 ? (
          <div className="text-center text-[#54949c] mt-20 px-6 flex flex-col items-center justify-center h-full pb-20">
            <SuitcaseIcon className="w-20 h-20 text-[#54949c] opacity-50 mb-6" />
            <h2 className="text-[22px] font-bold text-[#0A2E2E]">Tu Aventura te Espera</h2>
            <p className="text-[16px] mt-2 text-[#0A2E2E]">Guarda aquí los destinos e itinerarios que descubras para no perderles la pista.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {[...savedItems].reverse().map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-lg shadow-md border border-gray-100">
                <p className="text-[16px] text-[#0A2E2E] leading-relaxed whitespace-pre-wrap">{item.text}</p>
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt="Saved content"
                    className="mt-3 rounded-lg w-full object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedScreen;
