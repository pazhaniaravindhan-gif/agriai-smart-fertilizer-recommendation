import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { UserRole } from '../types';
import { 
  User, 
  Mail, 
  MapPin, 
  Globe, 
  Scale, 
  Bell, 
  Check, 
  ShieldCheck, 
  Sprout 
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, setUserRole } = useUser();
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [preferredUnits, setPreferredUnits] = useState<'Acres' | 'Hectares' | 'Bigha'>('Acres');
  const [language, setLanguage] = useState('English');
  const [weatherAlerts, setWeatherAlerts] = useState(true);
  const [scheduleAlerts, setScheduleAlerts] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-stone-50 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="pb-6 border-b border-stone-200/80">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200 mb-2">
            <User className="w-3.5 h-3.5" />
            <span>Account Settings</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
            Profile & Agronomic Preferences
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Configure regional measurement units, language support, and field notification preferences.
          </p>
        </div>

        {savedSuccess && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2 text-xs font-bold text-emerald-800 animate-in fade-in-50">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Preferences successfully updated and synchronized!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          {/* User Bio Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-stone-900 font-['Outfit',sans-serif]">Personal Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Email / Phone</label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Localization & Measurement Units */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-stone-900 font-['Outfit',sans-serif]">Field Measurement & Language</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Default Acreage Unit</label>
                <select
                  value={preferredUnits}
                  onChange={(e) => setPreferredUnits(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="Acres">Acres (Standard)</option>
                  <option value="Hectares">Hectares (Metric Standard)</option>
                  <option value="Bigha">Bigha (Regional North/Central)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Interface Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="English">English</option>
                  <option value="Hindi">हिन्दी (Hindi)</option>
                  <option value="Punjabi">ਪੰਜਾਬੀ (Punjabi)</option>
                  <option value="Marathi">मराठी (Marathi)</option>
                  <option value="Telugu">తెలుగు (Telugu)</option>
                  <option value="Spanish">Español</option>
                </select>
              </div>
            </div>
          </div>

          {/* Role Selection */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-stone-900 font-['Outfit',sans-serif]">Active Role Simulation</h3>
                <p className="text-xs text-stone-500">Switch workspace view according to your task</p>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                {user.role}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {(['Farmer', 'Expert', 'Admin'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setUserRole(r)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    user.role === r
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                      : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-stone-300'
                  }`}
                >
                  <span className="block text-sm font-bold">{r}</span>
                  <span className="block text-[10px] text-stone-500 mt-1">
                    {r === 'Farmer' ? 'Field & parcel operations' : r === 'Expert' ? 'Verification & calibration' : 'System administration'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-stone-900 font-['Outfit',sans-serif]">Application & Weather Alerts</h3>
            
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-100 cursor-pointer">
                <div>
                  <span className="text-xs font-bold text-stone-800 block">Rainfall & Weather Window Alerts</span>
                  <span className="text-[11px] text-stone-500">Notify 24 hours in advance if rain will wash away applied fertilizers.</span>
                </div>
                <input
                  type="checkbox"
                  checked={weatherAlerts}
                  onChange={(e) => setWeatherAlerts(e.target.checked)}
                  className="rounded border-stone-300 text-emerald-600 w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-100 cursor-pointer">
                <div>
                  <span className="text-xs font-bold text-stone-800 block">Upcoming Split Dosage Reminders</span>
                  <span className="text-[11px] text-stone-500">SMS / App notifications when crops transition to next growth stage.</span>
                </div>
                <input
                  type="checkbox"
                  checked={scheduleAlerts}
                  onChange={(e) => setScheduleAlerts(e.target.checked)}
                  className="rounded border-stone-300 text-emerald-600 w-4 h-4"
                />
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Save Profile Preferences</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
