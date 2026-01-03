
import React, { useState, useRef } from 'react';

const Toggle: React.FC<{ active: boolean; onToggle: () => void; color?: string }> = ({ active, onToggle, color = 'bg-blue-500' }) => (
  <button 
    onClick={onToggle}
    className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${active ? color : 'bg-gray-200 dark:bg-white/10'}`}
  >
    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${active ? 'translate-x-6' : 'translate-x-0'} shadow-sm`} />
  </button>
);

interface SettingsViewProps {
  userAvatar: string;
  onUpdateAvatar: (url: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ userAvatar, onUpdateAvatar, isDarkMode, onToggleDarkMode }) => {
  const [notifications, setNotifications] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [dailyGoal, setDailyGoal] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onUpdateAvatar(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto hide-scrollbar px-6 pt-10 pb-32 transition-colors duration-500">
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange} 
      />

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex flex-col">
          <h1 className="text-[34px] font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-blue-500 to-emerald-500">
            Settings
          </h1>
          <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mt-1">Configure your universe</p>
        </div>
        <button 
          onClick={handleAvatarClick}
          className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm flex items-center justify-center overflow-hidden hover:scale-105 transition-transform active:scale-95"
        >
           <img src={userAvatar} alt="avatar" className="w-10 h-10 object-cover rounded-lg" />
        </button>
      </div>

      {/* Profile Hero */}
      <div className="bg-white dark:bg-white/5 rounded-[3rem] p-8 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.06)] border border-gray-50 dark:border-white/10 mb-8 animate-slide-up">
        <div className="flex items-center gap-6">
          <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
            <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-tr from-violet-100 to-blue-50 dark:from-white/10 dark:to-white/5 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-xl overflow-hidden">
               <img src={userAvatar} alt="avatar" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
               <div className="absolute inset-0 bg-black/10 dark:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
               </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-blue-500 to-emerald-500 p-1.5 rounded-xl border-2 border-white dark:border-gray-800 shadow-lg">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-black text-gray-900 dark:text-white">Felix Anderson</h2>
            <div className="flex items-center gap-2">
               <span className="text-[10px] font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-500">Premium Member</span>
            </div>
            <p className="text-[12px] font-bold text-gray-400 dark:text-gray-500">felix.a@zenplan.com</p>
          </div>
        </div>
        <button 
          onClick={handleAvatarClick}
          className="w-full mt-6 py-4 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors rounded-[1.5rem] text-[12px] font-black uppercase tracking-widest text-gray-500 border border-gray-100 dark:border-white/10"
        >
           Change Avatar
        </button>
      </div>

      {/* Settings Sections */}
      <div className="flex flex-col gap-6">
        
        {/* Preferences Group */}
        <div className="flex flex-col gap-3">
          <h3 className="px-4 text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-gray-600">Preferences</h3>
          <div className="bg-white dark:bg-white/5 rounded-[2.5rem] p-4 shadow-sm border border-gray-50 dark:border-white/10 flex flex-col divide-y divide-gray-50 dark:divide-white/5">
            <div className="flex items-center justify-between p-4">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                 </div>
                 <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Push Notifications</span>
               </div>
               <Toggle active={notifications} onToggle={() => setNotifications(!notifications)} />
            </div>
            <div className="flex items-center justify-between p-4">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                 </div>
                 <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Daily Goal Reminder</span>
               </div>
               <Toggle active={dailyGoal} onToggle={() => setDailyGoal(!dailyGoal)} color="bg-emerald-500" />
            </div>
            <div className="flex items-center justify-between p-4">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-2xl bg-violet-50 dark:bg-violet-500/10 text-violet-500 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-8 0 4 4 0 0 0-8 0 4 4 0 0 1-8 0"/><path d="M12 2v10"/></svg>
                 </div>
                 <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Focus Mode (AI)</span>
               </div>
               <Toggle active={focusMode} onToggle={() => setFocusMode(!focusMode)} color="bg-violet-500" />
            </div>
          </div>
        </div>

        {/* Appearance Group */}
        <div className="flex flex-col gap-3">
          <h3 className="px-4 text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-gray-600">Appearance</h3>
          <div className="bg-white dark:bg-white/5 rounded-[2.5rem] p-8 shadow-sm border border-gray-50 dark:border-white/10 flex flex-col gap-6">
            <div className="flex justify-between items-center">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-2xl bg-gray-100 dark:bg-white/10 text-gray-800 dark:text-white flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>
                 </div>
                 <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Dark Mode</span>
               </div>
               <Toggle active={isDarkMode} onToggle={onToggleDarkMode} color="bg-gray-800 dark:bg-blue-600" />
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Accent Color</span>
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white dark:border-gray-800 shadow-md cursor-pointer" />
                <div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-white dark:border-gray-800 shadow-md cursor-pointer scale-110 ring-2 ring-purple-100 dark:ring-purple-900" />
                <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white dark:border-gray-800 shadow-md cursor-pointer" />
                <div className="w-6 h-6 rounded-full bg-amber-500 border-2 border-white dark:border-gray-800 shadow-md cursor-pointer" />
              </div>
            </div>
            <div className="flex justify-between items-center">
               <span className="text-sm font-bold text-gray-700 dark:text-gray-300">App Font</span>
               <div className="flex bg-gray-50 dark:bg-white/5 p-1 rounded-xl border border-gray-100 dark:border-white/10">
                  <button className="px-4 py-1.5 bg-white dark:bg-white/10 shadow-sm rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-900 dark:text-white">Sans</button>
                  <button className="px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-400">Serif</button>
               </div>
            </div>
          </div>
        </div>

        {/* Data & Backup */}
        <div className="flex flex-col gap-3">
          <h3 className="px-4 text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-gray-600">Safety</h3>
          <div className="bg-white dark:bg-white/5 rounded-[2.5rem] p-6 shadow-sm border border-gray-50 dark:border-white/10 flex flex-col gap-4">
             <button className="flex items-center justify-between w-full group">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                 </div>
                 <div className="flex flex-col items-start">
                   <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Cloud Sync</span>
                   <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500">Last synced 2 hours ago</span>
                 </div>
               </div>
               <svg className="text-gray-300 dark:text-gray-600 group-hover:text-blue-500 transition-colors" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6"/></svg>
             </button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="mt-4 px-2">
           <button className="w-full py-5 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-[2rem] text-[12px] font-black uppercase tracking-[0.2em] border border-rose-100 dark:border-rose-500/20 hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-all">
              Sign Out
           </button>
        </div>

      </div>
    </div>
  );
};

export default SettingsView;
