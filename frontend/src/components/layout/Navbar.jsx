import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { FiMenu, FiSearch, FiVideo, FiBell, FiUser } from 'react-icons/fi';
import Avatar from '../common/Avatar';
import Button from '../common/Button';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-yt-dark-bg/95 backdrop-blur-sm border-b border-gray-800 flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-gray-800 rounded-full transition-colors text-yt-text-primary"
        >
          <FiMenu size={24} />
        </button>
        <Link to="/" className="flex items-center gap-1">
          <div className="w-8 h-8 bg-youtube-red rounded-lg flex items-center justify-center">
            <FiVideo size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight hidden sm:block">ViewTube</span>
        </Link>
      </div>

      <div className="flex-1 max-w-2xl px-4 flex justify-center">
        <form 
          onSubmit={handleSearch} 
          className="w-full max-w-xl flex items-center bg-transparent border border-gray-700 rounded-full overflow-hidden focus-within:border-blue-500"
        >
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-yt-dark-bg px-4 py-2 outline-none text-yt-text-primary"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button 
            type="submit" 
            className="px-5 py-2 bg-gray-800 hover:bg-gray-700 transition-colors border-l border-gray-700"
          >
            <FiSearch size={20} className="text-gray-300" />
          </button>
        </form>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {user ? (
          <>
            <Link to="/upload" className="p-2 hover:bg-gray-800 rounded-full hidden sm:block">
              <FiVideo size={24} className="text-gray-300" />
            </Link>
            <button className="p-2 hover:bg-gray-800 rounded-full hidden sm:block">
              <FiBell size={24} className="text-gray-300" />
            </button>
            <div className="relative">
              <Avatar 
                src={user.avatar} 
                alt={user.username} 
                onClick={() => setShowDropdown(!showDropdown)} 
              />
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-yt-dark-surface border border-gray-700 rounded-lg shadow-lg py-2">
                  <Link 
                    to={`/c/${user.username}`} 
                    className="block px-4 py-2 hover:bg-gray-700"
                    onClick={() => setShowDropdown(false)}
                  >
                    Your Channel
                  </Link>
                  <Link 
                    to="/dashboard" 
                    className="block px-4 py-2 hover:bg-gray-700"
                    onClick={() => setShowDropdown(false)}
                  >
                    Dashboard
                  </Link>
                  <div className="h-px bg-gray-700 my-1"></div>
                  <button 
                    onClick={() => {
                      logout();
                      setShowDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-700 text-red-400"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <Link to="/login">
            <Button variant="secondary" className="flex items-center gap-2 rounded-full border border-gray-700">
              <FiUser size={18} />
              Sign in
            </Button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
