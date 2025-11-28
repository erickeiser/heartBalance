import React, { useState, useEffect } from 'react';
import { User, Save, Trash2, Heart } from 'lucide-react';
import { UserProfile } from '../types';
import { STORAGE_KEYS } from '../constants';

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: '',
    targetBP: '',
    targetBS: ''
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (stored) {
      try {
        setProfile(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse profile", e);
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClearData = () => {
    if (confirm("Are you sure? This will delete all your logs and profile data.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center py-6">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-10 h-10 text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-800">Your Profile</h1>
        <p className="text-slate-500">Manage your targets and personal details.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Full Name</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Age</label>
            <input
              type="number"
              name="age"
              value={profile.age}
              onChange={handleChange}
              placeholder="e.g. 45"
              className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
            />
          </div>
        </div>

        <div className="border-t border-slate-100 my-4"></div>

        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <Heart className="w-4 h-4 text-red-500" /> Health Targets
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Target Blood Pressure</label>
            <input
              type="text"
              name="targetBP"
              value={profile.targetBP}
              onChange={handleChange}
              placeholder="e.g. 120/80"
              className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Target Blood Sugar (mg/dL)</label>
            <input
              type="text"
              name="targetBS"
              value={profile.targetBS}
              onChange={handleChange}
              placeholder="e.g. 90"
              className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
            saved 
              ? 'bg-emerald-100 text-emerald-700' 
              : 'bg-emerald-600 text-white hover:bg-emerald-700'
          }`}
        >
          {saved ? 'Saved Successfully!' : (
            <>
              <Save className="w-5 h-5" /> Save Changes
            </>
          )}
        </button>
      </div>

      <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
        <h3 className="text-red-800 font-bold mb-2">Danger Zone</h3>
        <p className="text-red-600 text-sm mb-4">Resetting the application will delete all your progress logs and profile settings.</p>
        <button
          onClick={handleClearData}
          className="px-4 py-2 bg-white text-red-600 border border-red-200 rounded-lg hover:bg-red-100 text-sm font-semibold flex items-center gap-2"
        >
          <Trash2 className="w-4 h-4" /> Reset Application Data
        </button>
      </div>
    </div>
  );
};

export default Profile;