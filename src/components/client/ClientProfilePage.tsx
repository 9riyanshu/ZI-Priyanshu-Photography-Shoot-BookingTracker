import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Mail, Phone, Lock, Save, CheckCircle2 } from 'lucide-react';

export const ClientProfilePage: React.FC = () => {
  const { userName, userEmail, clientAvatar, setClientAvatar, setUserName, setUserEmail } = useApp();
  const [name, setName] = useState(userName || 'Sarah Tan');
  const [email, setEmail] = useState(userEmail || 'client@shootflow.com');
  const [phone, setPhone] = useState('+65 9123 4567');
  const [tempAvatar, setTempAvatar] = useState(clientAvatar || '');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setUserName(name);
    setUserEmail(email);
    setClientAvatar(tempAvatar);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setTempAvatar(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Client Account Profile</h1>
        <p className="text-xs text-slate-500 font-medium">Manage your personal information and preferences.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-4 text-xs">
        <div className="flex items-center gap-4 py-2 border-b border-slate-100 pb-4 mb-2">
          {tempAvatar ? (
            <img
              src={tempAvatar}
              alt={name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#16B296] shadow-xs"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-slate-200/70 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center shadow-xs">
              <User className="w-8 h-8 text-slate-600 dark:text-slate-400" />
            </div>
          )}
          <div>
            <span className="font-bold text-slate-900 dark:text-slate-100 block text-sm">Profile Avatar</span>
            <div className="flex items-center gap-2 mt-1">
              <label className="text-xs font-bold text-[#16B296] hover:text-[#118C76] hover:underline cursor-pointer">
                Upload new photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
              </label>
              {tempAvatar && (
                <button
                  type="button"
                  onClick={() => setTempAvatar('')}
                  className="text-xs font-bold text-rose-500 hover:text-rose-600 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>

        <div>
          <label className="block font-bold text-slate-700 mb-1">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-700 mb-1">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
          />
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          {isSaved && (
            <span className="font-bold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              Profile updated!
            </span>
          )}
          <button
            type="submit"
            className="ml-auto px-6 py-2.5 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76] flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
};
