import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Pages
import LandingPage from './pages/LandingPage';
import DashboardLayout from './pages/DashboardLayout';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/Navigation/ProtectedRoute';

// Auth Components
import Login from './components/Auth/Login';
import SignUp from './components/Auth/SignUp';
import EmailVerification from './components/Auth/EmailVerification';

// Dashboard & Feature Components
import Dashboard from './components/Dashboard/Dashboard';
import HelplineDirectory from './components/Helpline/HelplineDirectory';
import ForumPage from './components/Forum/ForumPage';
import ProfilePage from './components/Profile/ProfilePage';
import SettingsPage from './components/Settings/SettingsPage';
import AdminDashboard from './components/Admin/AdminDashboard';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/verify-email" element={<EmailVerification />} />

            {/* Authenticated Routes with Sidebar Layout */}
            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/helpline" element={<HelplineDirectory />} />
                <Route path="/forum" element={<ForumPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/admin" element={<AdminDashboard />} />
                
                {/* Placeholders for other routes mentioned in Sidebar */}
                <Route path="/sos" element={<div className="p-8 text-center"><h2 className="text-2xl text-danger font-bold">SOS Activated</h2><p>Emergency services have been notified.</p></div>} />
              </Route>
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
