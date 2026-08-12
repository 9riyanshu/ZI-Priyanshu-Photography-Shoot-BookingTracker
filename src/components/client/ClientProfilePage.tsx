import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Mail, Phone, Lock, Save, CheckCircle2 } from 'lucide-react';

export const ClientProfilePage: React.FC = () => {
  const { userName, userEmail, clientAvatar, setClientAvatar, setUserName, setUserEmail, deleteAccount, updateClientProfile, clients } = useApp();
  
  const currentClient = clients.find(c => c.email.toLowerCase() === userEmail.toLowerCase());
  
  const [name, setName] = useState(currentClient?.name || userName || 'Sarah Tan');
  const [email, setEmail] = useState(currentClient?.email || userEmail || 'client@shootflow.com');
  const [phone, setPhone] = useState(currentClient?.phone || '+65 9123 4567');
  const [tempAvatar, setTempAvatar] = useState(currentClient?.avatarUrl || clientAvatar || '');
  const [isSaved, setIsSaved] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Synchronize inputs when switching logged-in clients
  useEffect(() => {
    if (currentClient) {
      setName(currentClient.name);
      setEmail(currentClient.email);
      setPhone(currentClient.phone);
      setTempAvatar(currentClient.avatarUrl || '');
    } else {
      setName(userName || 'Sarah Tan');
      setEmail(userEmail || 'client@shootflow.com');
      setTempAvatar(clientAvatar || '');
    }
  }, [userEmail]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setUserName(name);
    setUserEmail(email);
    setClientAvatar(tempAvatar);
    updateClientProfile(email, { name, email, phone, avatarUrl: tempAvatar });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 200;
          const MAX_HEIGHT = 200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
            setTempAvatar(compressedBase64);
          } else {
            setTempAvatar(event.target?.result as string);
          }
        };
        img.src = event.target?.result as string;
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
            className="ml-auto px-6 py-2.5 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76] flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save Profile
          </button>
        </div>
      </form>

      {/* Danger Zone: Delete Account */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-rose-200 shadow-2xs space-y-4 text-xs">
        <div>
          <h3 className="font-extrabold text-rose-600 text-sm">Danger Zone</h3>
          <p className="text-xs text-slate-500 font-medium">Permanently delete your account and remove all your data from ShootFlow.</p>
        </div>
        <div className="pt-2 flex items-center justify-between border-t border-rose-100">
          <span className="text-slate-600 font-medium">Once deleted, your account cannot be recovered.</span>
          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="px-4 py-2 rounded-xl bg-rose-50 text-rose-600 font-bold hover:bg-rose-100 border border-rose-200 cursor-pointer"
          >
            Delete Account
          </button>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200 text-xs">
            <h3 className="font-extrabold text-slate-900 text-base">Delete Account</h3>
            <p className="text-slate-600 leading-relaxed">
              Are you sure you want to permanently delete your account (<span className="font-bold">{userEmail}</span>)? All your bookings, messages, and associated data will be removed.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteAccount();
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-700 cursor-pointer"
              >
                Yes, Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
