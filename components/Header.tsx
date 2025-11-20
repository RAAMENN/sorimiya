import React from 'react';
import { Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-8 flex items-center justify-center">
      <div className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity duration-500">
        <div className="p-2 rounded-full bg-zen-100 text-zen-600">
          <Sparkles strokeWidth={1.5} className="w-5 h-5" />
        </div>
        <h1 className="text-xl font-medium tracking-widest text-zen-800 uppercase">
          DreamScreen
        </h1>
      </div>
    </header>
  );
};

export default Header;