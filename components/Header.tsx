import React from 'react';
import SearchBar from './SearchBar';
import { LogoutIcon } from './icons/LogoutIcon';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

interface HeaderProps {
  user: { email: string; role: 'user' | 'admin' } | null;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchVisible: boolean;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, searchQuery, setSearchQuery, isSearchVisible }) => {
  return (
    <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-lg shadow-lg shadow-amber-500/10 p-4 sm:p-6">
      <div className="container mx-auto flex justify-between items-center gap-4">
        <a href="#/" className="text-2xl sm:text-3xl font-bold tracking-wider text-amber-400" style={{ fontFamily: 'Georgia, serif' }}>
          Moviezzade
        </a>
        <div className={`flex-1 max-w-md transition-opacity duration-300 ${isSearchVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        </div>
        <div className="flex items-center gap-4">
          {user?.role === 'admin' && (
            <a href="#/admin" className="hidden sm:flex items-center gap-2 text-sm text-gray-300 hover:text-amber-400 transition-colors">
              <ShieldCheckIcon className="h-5 w-5" />
              Admin
            </a>
          )}
          <span className="hidden sm:inline text-sm text-gray-400 truncate max-w-xs" title={user?.email}>Welcome, {user?.email}</span>
          <button
            onClick={onLogout}
            className="flex items-center justify-center h-9 w-9 bg-gray-800 text-white rounded-full hover:bg-amber-500 hover:text-black transition-colors"
            aria-label="Logout"
          >
            <LogoutIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;