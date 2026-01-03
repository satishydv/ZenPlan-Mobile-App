
import React from 'react';
import { ViewType } from '../types';
import { HomeIcon, CategoryIcon, StatsIcon, SettingsIcon, ScheduleIcon } from '../constants';

interface NavigationProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const tabs: { id: ViewType; label: string; icon: React.ReactNode }[] = [
    { id: 'Home', label: 'Home', icon: <HomeIcon /> },
    { id: 'Schedule', label: 'Schedule', icon: <ScheduleIcon /> },
    { id: 'Categories', label: 'Vault', icon: <CategoryIcon /> },
    { id: 'Stats', label: 'Stats', icon: <StatsIcon /> },
    { id: 'Settings', label: 'Zen', icon: <SettingsIcon /> },
  ];

  return (
    <div className="absolute bottom-6 left-0 right-0 px-4 z-50 pointer-events-none transition-all duration-500">
      <nav className="pointer-events-auto px-1.5 py-1.5 flex justify-between items-center rounded-[3.5rem] shadow-[0_15px_45px_-10px_rgba(0,0,0,0.12)] dark:shadow-[0_15px_45px_-10px_rgba(0,0,0,0.5)] border border-white/80 dark:border-white/10 bg-white/80 dark:bg-[#1a1a1a]/90 backdrop-blur-[24px] transition-all duration-500">
        {tabs.map((tab) => {
          const isActive = currentView === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={`relative flex items-center h-[50px] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isActive 
                  ? 'flex-[2.2] bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 px-4 rounded-[2.5rem] text-white shadow-lg' 
                  : 'flex-1 justify-center'
              }`}
            >
              <div className={`flex items-center justify-center transition-all duration-300 ${
                isActive 
                  ? 'mr-2 scale-110' 
                  : 'text-gray-400 dark:text-gray-600 hover:text-gray-600 dark:hover:text-gray-400'
              }`}>
                {React.cloneElement(tab.icon as React.ReactElement, {
                  width: isActive ? 18 : 22,
                  height: isActive ? 18 : 22,
                  strokeWidth: isActive ? 3 : 2.5
                })}
              </div>
              
              {isActive && (
                <span className="text-[13px] font-bold tracking-tight whitespace-nowrap">
                  {tab.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Navigation;
