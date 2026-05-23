import React, { useState } from 'react';
import Card from '../Common/Card';
import Button from '../Common/Button';
import { Bell, Lock, Settings, Trash2 } from 'lucide-react';

const SettingsPage = () => {
  const [notifications, setNotifications] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(false);

  const Toggle = ({ checked, onChange }) => (
    <button type="button" onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-all duration-300 ${checked ? 'bg-primary' : 'bg-gray-200'}`}>
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ${checked ? 'translate-x-5' : ''}`} />
    </button>
  );

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
          <Settings size={20} className="text-gray-500" />
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900">Settings</h1>
      </div>

      <div className="space-y-4">
        <Card>
          <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-gray-50">
            <Bell size={18} className="text-primary" />
            <h2 className="text-base font-bold text-gray-900">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Push Notifications</p>
                <p className="text-xs text-gray-400 mt-0.5">Receive alerts on your device</p>
              </div>
              <Toggle checked={notifications} onChange={() => setNotifications(!notifications)} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Email Notifications</p>
                <p className="text-xs text-gray-400 mt-0.5">Get weekly digest and alerts via email</p>
              </div>
              <Toggle checked={emailNotifs} onChange={() => setEmailNotifs(!emailNotifs)} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-gray-50">
            <Lock size={18} className="text-primary" />
            <h2 className="text-base font-bold text-gray-900">Privacy & Security</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Profile Visibility</p>
                <p className="text-xs text-gray-400 mt-0.5">Who can see your forum posts</p>
              </div>
              <select className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option>Public</option><option>College Only</option><option>Private</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Two-Factor Authentication</p>
                <p className="text-xs text-gray-400 mt-0.5">Add extra security to your account</p>
              </div>
              <Button variant="outline" size="sm" className="text-xs">Enable</Button>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-gray-50">
            <Trash2 size={18} className="text-danger" />
            <h2 className="text-base font-bold text-gray-900">Danger Zone</h2>
          </div>
          <p className="text-sm text-gray-500 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
          <Button variant="danger" size="sm" className="text-xs gap-1.5"><Trash2 size={12}/> Delete my account</Button>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;
