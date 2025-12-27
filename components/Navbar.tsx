
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from '../constants';
import { NavigationPaths } from '../types';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Experience', path: NavigationPaths.HOME },
    { name: 'Heritage', path: NavigationPaths.ABOUT },
    { name: 'Atelier', path: NavigationPaths.PRODUCTS },
    { name: 'Journal', path: NavigationPaths.BLOG },
    { name: 'Connect', path: NavigationPaths.CONTACT },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3">
        <Logo />
        <span className="font-bold tracking-widest text-lg hidden sm:block">STARBUCKS</span>
      </Link>
      
      <div className="flex items-center gap-8">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`text-sm uppercase tracking-tighter font-medium transition-colors hover:text-[#B87333] ${
              location.pathname === item.path ? 'text-[#B87333]' : 'text-[#E0F2F1]'
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <button className="hidden md:block border border-[#E0F2F1] px-5 py-2 text-xs uppercase tracking-widest hover:bg-[#E0F2F1] hover:text-[#051A14] transition-all">
        Membership
      </button>
    </nav>
  );
};

export default Navbar;
