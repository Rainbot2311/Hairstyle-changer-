import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Analyzing your features...",
  "Consulting our AI stylists...",
  "Rendering pixels and perfecting shades...",
  "Generating your new look...",
  "Crafting the perfect style...",
  "Almost there, the big reveal is moments away...",
];

export const LoadingSpinner: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-8 min-h-[300px]">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-purple-500"></div>
      <p className="text-lg text-gray-300 font-medium transition-opacity duration-500 text-center">
        {loadingMessages[messageIndex]}
      </p>
    </div>
  );
};