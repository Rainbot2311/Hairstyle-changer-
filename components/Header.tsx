import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center my-8 md:my-12">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
          Virtual Hairstyle Studio
        </span>
      </h1>
      <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
        Upload your photo and describe your personality to get a unique, AI-generated hairstyle.
      </p>
    </header>
  );
};