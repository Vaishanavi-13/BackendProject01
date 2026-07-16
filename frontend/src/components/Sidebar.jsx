import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiHome, FiTrendingUp, FiMusic, FiFilm, FiBookmark, FiClock, FiChevronDown } from 'react-icons/fi';

const Sidebar = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems = [
    { icon: FiHome, label: 'Home', path: '/' },
    { icon: FiTrendingUp, label: 'Trending', path: '/trending' },
    { icon: FiSubscriptions, label: 'Subscriptions', path: '/subscriptions' },
  ];

  const userItems = [
    { icon: FiClock, label: 'Watch History', path: '/history' },
    { icon: FiBookmark, label: 'Liked Videos', path: '/liked' },
    { icon: FiMusic, label: 'My Playlists', path: '/playlists' },
  ];

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ icon: Icon, label, path }) => (
    <Link
      to={path}
      className={`flex items-center gap-4 px-4 py-3 rounded-lg transition ${
        isActive(path)
          ? 'bg-gray-800 text-blue-400'
          : 'text-gray-300 hover:bg-gray-800'
      }`}
    >
      <Icon size={20} />
      <span className={`${isExpanded ? 'inline' : 'hidden'} lg:inline`}>{label}</span>
    </Link>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex fixed left-0 top-16 h-[calc(100vh-64px)] bg-gray-900 border-r border-gray-800 flex-col overflow-y-auto transition-all duration-300 ${
          isExpanded ? 'w-64' : 'w-20'
        }`}
      >
        <nav className="p-4 space-y-2">
          <div className="text-xs uppercase tracking-wider text-gray-500 px-4 py-2">Menu</div>
          {navItems.map((item) => (
            <NavLink key={item.path} {...item} />
          ))}

          {isAuthenticated && (
            <>
              <div className="my-4 border-t border-gray-800"></div>
              <div className="text-xs uppercase tracking-wider text-gray-500 px-4 py-2">Library</div>
              {userItems.map((item) => (
                <NavLink key={item.path} {...item} />
              ))}
            </>
          )}
        </nav>

        {/* Sidebar Toggle */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mx-4 mb-4 p-2 hover:bg-gray-800 rounded-lg text-gray-300 transition"
        >
          <FiChevronDown size={20} className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </button>
      </aside>

      {/* Mobile Sidebar (Bottom Navigation) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 flex justify-around">
        {navItems.slice(0, 3).map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 px-4 py-3 flex-1 transition ${
                isActive(item.path) ? 'text-blue-400' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={24} />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
};

// FiSubscriptions icon (fallback if not available)
const FiSubscriptions = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 12a8 8 0 0 1 15.477-2" />
    <path d="M2 4h7v7H2z" />
    <circle cx="20" cy="14" r="4" />
  </svg>
);

export default Sidebar;
