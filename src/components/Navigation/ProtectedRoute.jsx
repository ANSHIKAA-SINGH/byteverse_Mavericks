import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Shield, Ban } from 'lucide-react';

const ProtectedRoute = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
            <Shield className="text-white" size={24} />
          </div>
          <p className="text-gray-500 font-medium">Loading SecureShe...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Block banned or suspended users
  if (user.status === 'banned' || user.status === 'suspended') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="bg-white rounded-2xl border border-red-100 shadow-xl max-w-md w-full p-8 text-center space-y-5">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto">
            <Ban className="text-red-500" size={32} />
          </div>
          <h2 className="text-xl font-extrabold text-gray-900">Account {user.status === 'banned' ? 'Banned' : 'Suspended'}</h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            {user.status === 'banned'
              ? 'Your account has been permanently banned for violating our community safety policies. If you believe this is an error, please contact support.'
              : 'Your account has been temporarily suspended. Please contact support for more information about when access will be restored.'}
          </p>
          <p className="text-xs text-gray-400">Contact: support@secureshe.app</p>
        </div>
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;
