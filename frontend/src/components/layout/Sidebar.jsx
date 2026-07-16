import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import { useAuth } from '@/context/AuthContext';
import { 
  FiHome, FiVideo, FiFolder, FiClock, FiThumbsUp, FiSettings, FiTwitter, FiUsers
} from 'react-icons/fi';

const SidebarItem = ({ icon: Icon, label, to, isExpanded }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => clsx(
        'flex items-center gap-4 px-3 py-2.5 rounded-lg transition-colors mx-2',
        isActive ? 'bg-gray-800 text-white font-medium' : 'hover:bg-gray-800 text-gray-300',
        !isExpanded && 'justify-center'
      )}
      title={!isExpanded ? label : undefined}
    >
      <Icon size={22} className="flex-shrink-0" />
      {isExpanded && <span className="truncate">{label}</span>}
    </NavLink>
  );
};

const Sidebar = ({ isExpanded }) => {
  const { user } = useAuth();

  return (
    <aside 
      className={clsx(
        'fixed left-0 top-16 bottom-0 bg-yt-dark-bg border-r border-gray-800 overflow-y-auto z-40 transition-all duration-300',
        isExpanded ? 'w-60' : 'w-[72px]'
      )}
    >
      <div className="py-4 flex flex-col gap-1 border-b border-gray-800 pb-4">
        <SidebarItem icon={FiHome} label="Home" to="/" isExpanded={isExpanded} />
        <SidebarItem icon={FiTwitter} label="Tweets" to="/tweets" isExpanded={isExpanded} />
      </div>

      {user && (
        <>
          <div className="py-4 flex flex-col gap-1 border-b border-gray-800 pb-4">
            {isExpanded && <h3 className="px-5 text-sm font-semibold text-gray-400 mb-2">You</h3>}
            <SidebarItem icon={FiFolder} label="Playlists" to="/playlists" isExpanded={isExpanded} />
            <SidebarItem icon={FiVideo} label="Your Videos" to={`/c/${user.username}`} isExpanded={isExpanded} />
            <SidebarItem icon={FiClock} label="History" to="/history" isExpanded={isExpanded} />
            <SidebarItem icon={FiThumbsUp} label="Liked Videos" to="/liked-videos" isExpanded={isExpanded} />
          </div>

          <div className="py-4 flex flex-col gap-1 border-b border-gray-800 pb-4">
            {isExpanded && <h3 className="px-5 text-sm font-semibold text-gray-400 mb-2">Subscriptions</h3>}
            <SidebarItem icon={FiUsers} label="Subscriptions" to="/subscriptions" isExpanded={isExpanded} />
          </div>
        </>
      )}

      <div className="py-4 flex flex-col gap-1">
        <SidebarItem icon={FiSettings} label="Settings" to="/settings" isExpanded={isExpanded} />
      </div>
    </aside>
  );
};

export default Sidebar;
