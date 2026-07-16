import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { clsx } from 'clsx';

const MainLayout = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);

  // Auto-collapse sidebar on smaller screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarExpanded(false);
      } else {
        setIsSidebarExpanded(true);
      }
    };
    
    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-yt-dark-bg text-yt-text-primary overflow-hidden">
      <Navbar toggleSidebar={() => setIsSidebarExpanded(!isSidebarExpanded)} />
      
      <div className="flex flex-1 mt-16 overflow-hidden">
        <Sidebar isExpanded={isSidebarExpanded} />
        
        <main 
          className={clsx(
            'flex-1 overflow-y-auto transition-all duration-300',
            isSidebarExpanded ? 'ml-60' : 'ml-[72px]'
          )}
        >
          <div className="p-4 md:p-6 mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
