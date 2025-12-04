
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 text-center py-6 shadow-lg">
      <h1 className="text-3xl font-bold text-blue-400">
        GTA-SAMP Script Prompt Generator
      </h1>
      <p className="mt-2 text-gray-400 text-lg">
        Generate detailed prompts for your GTA:SAMP scripts (.lua, .cleo, .asi)
      </p>
    </header>
  );
};
