import React from 'react';
import { Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-8 flex items-center justify-center">
      <div className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity duration-500">
        <h1 className="text-xl font-medium tracking-widest text-zen-800 uppercase">
          Sorimiya
        </h1>
      </div>
    </header>
  );
};

export default Header;