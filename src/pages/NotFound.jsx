import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import Button from '../components/Common/Button';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-8">
        <Shield size={28} className="text-gray-300" />
      </div>
      <h1 className="text-6xl font-extrabold text-gray-200 mb-2">404</h1>
      <p className="text-xl font-bold text-gray-900 mb-2">Page not found</p>
      <p className="text-sm text-gray-500 mb-8 text-center max-w-sm">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/">
        <Button size="lg">Return Home</Button>
      </Link>
    </div>
  );
};

export default NotFound;
