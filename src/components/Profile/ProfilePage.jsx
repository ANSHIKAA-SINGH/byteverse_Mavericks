import React, { useState, useContext, useEffect } from 'react';
import Card from '../Common/Card';
import Button from '../Common/Button';
import { User, Mail, Phone, MapPin, Shield, Edit2, Camera } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Jane Doe', email: 'jane.doe@university.edu', phone: '+91 98765 43210', college: 'National Institute of Technology Patna', emergencyContact: 'Mom: +91 91234 56789'
  });

  // Sync state with AuthContext if user is available
  useEffect(() => {
    if (user) {
      setProfile(prev => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
        college: user.college || prev.college
      }));
    }
  }, [user]);

  const handleChange = (e) => setProfile({...profile, [e.target.name]: e.target.value});

  const fields = [
    { key: 'name', label: 'Full Name', icon: User },
    { key: 'email', label: 'Email Address', icon: Mail },
    { key: 'phone', label: 'Phone Number', icon: Phone },
    { key: 'college', label: 'College / University', icon: MapPin },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">My Profile</h1>
        <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? 'ghost' : 'outline'} size="sm" className="gap-2">
          <Edit2 size={14} /> {isEditing ? 'Cancel' : 'Edit'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-2xl gradient-primary text-white flex items-center justify-center font-extrabold text-3xl shadow-lg shadow-primary/25">{profile.name.charAt(0)}</div>
            {isEditing && (
              <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:text-primary shadow-sm transition-colors">
                <Camera size={14} />
              </button>
            )}
          </div>
          <h2 className="text-lg font-bold text-gray-900">{profile.name}</h2>
          <p className="text-sm text-gray-400 mb-3">Student</p>
          <span className="bg-emerald-50 text-emerald-600 text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 uppercase tracking-wider">
            <Shield size={10}/> Verified
          </span>
        </Card>

        <Card className="md:col-span-2">
          <h3 className="text-base font-bold text-gray-900 border-b border-gray-50 pb-3 mb-5">Personal Information</h3>
          <div className="space-y-5">
            {fields.map(f => {
              const Icon = f.icon;
              return (
                <div key={f.key} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={16} className="text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-gray-400 font-medium uppercase tracking-wider">{f.label}</label>
                    {isEditing ? 
                      <input type="text" name={f.key} value={profile[f.key]} onChange={handleChange}
                        className="w-full mt-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /> :
                      <p className="text-sm font-medium text-gray-900 mt-0.5">{profile[f.key]}</p>
                    }
                  </div>
                </div>
              );
            })}
          </div>
          {isEditing && (
            <div className="mt-6 pt-4 border-t border-gray-50 flex justify-end">
              <Button onClick={() => setIsEditing(false)} size="sm">Save Changes</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;
