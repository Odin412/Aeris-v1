import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 mb-2">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
              <span className="text-accent font-bold text-2xl">A</span>
            </div>
            <span className="text-3xl font-bold text-black">Aeris</span>
          </div>
          <p className="text-sm text-gray-600">
            Intelligent Real Estate OS
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Powered by <span className="font-bold">TitanAI</span>
          </p>
        </div>

        {/* Auth Content */}
        <Outlet />

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          <p>&copy; 2024 Aeris. All rights reserved.</p>
          <p className="mt-1">Powered by TitanAI</p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
