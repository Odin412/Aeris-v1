import { Outlet, Link } from 'react-router-dom';
import { Home, LogIn, UserPlus } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

const MarketplaceLayout = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="text-accent font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold text-black">Aeris</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-black font-medium">
                Properties
              </Link>
              <Link to="/" className="text-gray-700 hover:text-black font-medium">
                Agents
              </Link>
              <Link to="/" className="text-gray-700 hover:text-black font-medium">
                About
              </Link>
            </nav>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-3">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn btn-primary">
                  <Home className="h-4 w-4 mr-2 inline" />
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline">
                    <LogIn className="h-4 w-4 mr-2 inline" />
                    Sign In
                  </Link>
                  <Link to="/register" className="btn btn-primary">
                    <UserPlus className="h-4 w-4 mr-2 inline" />
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-black text-white mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About */}
            <div>
              <h3 className="font-bold text-lg mb-4">Aeris</h3>
              <p className="text-gray-400 text-sm">
                The intelligent real estate platform powered by AI to help you buy, sell, rent, and invest.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/" className="hover:text-white">Browse Properties</Link></li>
                <li><Link to="/" className="hover:text-white">Find Agents</Link></li>
                <li><Link to="/" className="hover:text-white">Market Insights</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/" className="hover:text-white">Help Center</Link></li>
                <li><Link to="/" className="hover:text-white">Blog</Link></li>
                <li><Link to="/" className="hover:text-white">API Docs</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm">
                support@aeris-platform.com
              </p>
              <p className="text-gray-400 text-sm mt-2">
                1-800-AERIS-AI
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Aeris. All rights reserved.</p>
            <p className="mt-1">
              Powered by <span className="text-accent font-bold">TitanAI</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MarketplaceLayout;
