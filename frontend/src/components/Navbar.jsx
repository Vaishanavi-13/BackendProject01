import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiSearch, FiMenu, FiX, FiLogOut, FiUser, FiUpload } from 'react-icons/fi';
import { FiHome, FiCompass } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800 shadow-lg">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <span className="hidden sm:inline text-xl font-bold text-white">VidHub</span>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 mx-4 max-w-md">
            <div className="relative hidden md:flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search videos..."
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-gray-400 hover:text-white">
                <FiSearch size={20} />
              </button>
            </div>
          </form>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link to="/upload" className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition">
                  <FiUpload size={18} />
                  <span className="hidden lg:inline">Upload</span>
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 transition"
                  >
                    <img
                      src={user?.avatar || '/avatar-placeholder.png'}
                      alt="Avatar"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="hidden sm:inline text-gray-300">{user?.username}</span>
                  </button>
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700">
                      <Link
                        to={`/profile/${user?.username}`}
                        className="flex items-center gap-2 px-4 py-3 text-gray-300 hover:bg-gray-700 transition"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <FiUser size={18} />
                        My Channel
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-3 text-red-400 hover:bg-gray-700 transition border-t border-gray-700"
                      >
                        <FiLogOut size={18} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-blue-400 hover:text-blue-300 transition">
                  Sign In
                </Link>
                <Link to="/register" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-300 hover:text-white">
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-800">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative flex">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-500 focus:outline-none"
                />
                <button type="submit" className="px-3 py-2 bg-gray-700 rounded-r-lg text-gray-300 hover:text-white">
                  <FiSearch size={20} />
                </button>
              </div>
            </form>
            {isAuthenticated ? (
              <>
                <Link to="/upload" className="block px-4 py-2 text-gray-300 hover:bg-gray-800">
                  Upload Video
                </Link>
                <Link to={`/profile/${user?.username}`} className="block px-4 py-2 text-gray-300 hover:bg-gray-800">
                  My Channel
                </Link>
                <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-400 hover:bg-gray-800">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-4 py-2 text-gray-300 hover:bg-gray-800">
                  Sign In
                </Link>
                <Link to="/register" className="block px-4 py-2 text-blue-400 hover:bg-gray-800">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
