import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';

const Layout = ({ children }) => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-gray-950">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        {isAuthenticated && <Sidebar />}

        {/* Content Area */}
        <main className={`flex-1 ${isAuthenticated ? 'md:ml-20' : ''} pb-20 md:pb-0`}>
          <div className="min-h-screen">
            {children}
          </div>
          {/* Footer */}
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default Layout;
