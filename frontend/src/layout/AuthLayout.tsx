import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Column */}
      <div className="w-full md:w-3/5 bg-gray-600 flex items-start justify-start p-8 md:min-h-screen">
        <h1 className="text-white text-2xl font-bold">Trade Co</h1>
      </div>

      {/* Right Column */}
      <div className="w-full md:w-2/5 flex items-center justify-center bg-white py-8 md:py-0">
        <div className="max-w-md w-full p-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;