
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 w-full">
      <h1 className="text-4xl md:text-5xl font-bold text-amber-300 text-center tracking-wider" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
        關聖帝君 線上求籤
      </h1>
      <p className="text-center text-amber-100/80 mt-2 text-lg">Guan Sheng Di Jun Online Fortune Telling</p>
    </header>
  );
};

export default Header;
