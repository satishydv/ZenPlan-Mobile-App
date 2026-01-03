
import React, { useMemo, useEffect, useState } from 'react';
import { Task, Priority } from '../types';
import { CATEGORIES } from '../constants';

interface StatsViewProps {
  tasks: Task[];
  userAvatar: string;
}

const StatsView: React.FC<StatsViewProps> = ({ tasks, userAvatar }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.isCompleted).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    
    // Priority Distribution
    const priorityCounts = {
      High: tasks.filter(t => t.priority === 'High').length,
      Medium: tasks.filter(t => t.priority === 'Medium').length,
      Low: tasks.filter(t => t.priority === 'Low').length,
    };

    // Time of Day Analysis (Enhanced)
    const timeBlocks = {
      Morning: tasks.filter(t => {
        const hourStr = t.timeRange?.split(':')[0] || '0';
        const hour = parseInt(hourStr);
        return hour >= 5 && hour < 12;
      }).length,
      Afternoon: tasks.filter(t => {
        const hourStr = t.timeRange?.split(':')[0] || '0';
        const hour = parseInt(hourStr);
        const isPM = t.timeRange?.toLowerCase().includes('pm');
        const adjustedHour = isPM && hour !== 12 ? hour + 12 : hour;
        return adjustedHour >= 12 && adjustedHour < 18;
      }).length,
      Evening: tasks.filter(t => {
        const hourStr = t.timeRange?.split(':')[0] || '0';
        const hour = parseInt(hourStr);
        const isPM = t.timeRange?.toLowerCase().includes('pm');
        const adjustedHour = isPM && hour !== 12 ? hour + 12 : hour;
        return adjustedHour >= 18 || adjustedHour < 5;
      }).length,
    };

    // Category Distribution
    const categoryData = CATEGORIES.map(cat => {
      const count = tasks.filter(t => t.category.toLowerCase() === cat.name.toLowerCase()).length;
      return { name: cat.name, count, color: cat.color };
    }).filter(c => c.count > 0).sort((a, b) => b.count - a.count);

    return { total, completed, percentage, priorityCounts, timeBlocks, categoryData };
  }, [tasks]);

  const PriorityDonut = () => {
    // Explicitly casting properties to handle inference issues
    const total = (stats.priorityCounts.High as number) + (stats.priorityCounts.Medium as number) + (stats.priorityCounts.Low as number) || 1;
    const highP = ((stats.priorityCounts.High as number) / total) * 100;
    const medP = ((stats.priorityCounts.Medium as number) / total) * 100;
    const lowP = ((stats.priorityCounts.Low as number) / total) * 100;

    return (
      <div className="flex items-center gap-10">
        <div className="relative w-36 h-36">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="currentColor" strokeWidth="4" className="text-gray-100 dark:text-white/5" />
            
            {/* Segments */}
            <circle 
              cx="18" cy="18" r="15.915" fill="none" stroke="url(#blue-grad)" strokeWidth="4.5" 
              strokeDasharray={`${lowP} ${100 - lowP}`} 
              strokeDashoffset="0"
              strokeLinecap="round"
              className="transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            />
            <circle 
              cx="18" cy="18" r="15.915" fill="none" stroke="url(#orange-grad)" strokeWidth="4.5" 
              strokeDasharray={`${medP} ${100 - medP}`} 
              strokeDashoffset={-lowP}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            />
            <circle 
              cx="18" cy="18" r="15.915" fill="none" stroke="url(#red-grad)" strokeWidth="4.5" 
              strokeDasharray={`${highP} ${100 - highP}`} 
              strokeDashoffset={-(lowP + medP)}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            />

            <defs>
              <linearGradient id="red-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EF4444" /><stop offset="100%" stopColor="#B91C1C" />
              </linearGradient>
              <linearGradient id="orange-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" /><stop offset="100%" stopColor="#B45309" />
              </linearGradient>
              <linearGradient id="blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-black text-gray-900 dark:text-white">{stats.total as number}</span>
            <span className="text-[9px] font-black uppercase text-gray-400 tracking-[0.15em]">Focus</span>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.4)]" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">High</span>
              <span className="text-[14px] font-black text-gray-900 dark:text-white">{stats.priorityCounts.High as number} Tasks</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.4)]" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Medium</span>
              <span className="text-[14px] font-black text-gray-900 dark:text-white">{stats.priorityCounts.Medium as number} Tasks</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.4)]" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Low</span>
              <span className="text-[14px] font-black text-gray-900 dark:text-white">{stats.priorityCounts.Low as number} Tasks</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto hide-scrollbar px-6 pt-10 pb-32 transition-colors duration-500 bg-white dark:bg-[#050505]">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex flex-col">
          <h1 className="text-[36px] font-black tracking-tighter">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-blue-500 to-emerald-500">
              Insights
            </span>
          </h1>
          <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.25em] mt-1">Analytics Dashboard</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm flex items-center justify-center overflow-hidden transition-all hover:scale-105 active:scale-95">
           <img src={userAvatar} alt="avatar" className="w-10 h-10 object-cover rounded-lg" />
        </div>
      </div>

      {/* Completion Hero */}
      <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#1a1a1a] to-[#050505] p-8 mb-10 shadow-2xl animate-slide-up border border-white/5">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 blur-[80px] rounded-full -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/10 blur-[80px] rounded-full -ml-16 -mb-16" />
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-10">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Overall Mastery</p>
              <h2 className="text-5xl font-black text-white tracking-tight">{stats.percentage as number}<span className="text-blue-500">%</span></h2>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            </div>
          </div>
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
             <div 
               className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 transition-all duration-1000 ease-out" 
               style={{ width: `${stats.percentage as number}%` }}
             />
          </div>
          <div className="flex justify-between mt-4">
            {/* Fix for unknown type error at line 199 using type assertion */}
            <span className="text-[11px] font-black text-white/30 uppercase tracking-widest">{stats.completed as number} Done</span>
            {/* Fix for arithmetic error at line 200 by casting LHS and RHS to number */}
            <span className="text-[11px] font-black text-white/30 uppercase tracking-widest">{(stats.total as number) - (stats.completed as number)} Left</span>
          </div>
        </div>
      </div>

      {/* Priority Pulse Section */}
      <div className="mb-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-gray-600 mb-6 px-2">Priority Pulse</h3>
        <div className="bg-gray-50 dark:bg-white/5 rounded-[2.5rem] p-8 border border-gray-100 dark:border-white/10 shadow-sm">
          <PriorityDonut />
        </div>
      </div>

      {/* Peak Performance Section */}
      <div className="mb-10 animate-slide-up" style={{ animationDelay: '200ms' }}>
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-gray-600 mb-6 px-2">Peak Performance</h3>
        <div className="bg-gray-50 dark:bg-white/5 rounded-[2.5rem] p-8 border border-gray-100 dark:border-white/10 shadow-sm flex flex-col gap-6">
          {Object.entries(stats.timeBlocks).map(([block, count], idx) => {
            const max = Math.max(...Object.values(stats.timeBlocks).map(v => v as number)) || 1;
            const width = ((count as number) / max) * 100;
            const gradients = [
              'from-amber-400 to-orange-500',
              'from-blue-400 to-indigo-500',
              'from-purple-400 to-fuchsia-500'
            ];
            return (
              <div key={block} className="flex flex-col gap-2">
                <div className="flex justify-between items-center px-1">
                  <span className="text-[12px] font-black text-gray-700 dark:text-gray-300 uppercase tracking-wide">{block}</span>
                  <span className="text-[12px] font-black text-gray-400">{count as number} tasks</span>
                </div>
                <div className="w-full h-4 bg-white dark:bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${gradients[idx]} transition-all duration-1000 ease-out delay-500`}
                    style={{ width: isMounted ? `${width}%` : '0%' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Momentum Section */}
      <div className="mb-10 animate-slide-up" style={{ animationDelay: '300ms' }}>
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-gray-600 mb-6 px-2">Category Momentum</h3>
        <div className="grid grid-cols-2 gap-4">
           {stats.categoryData.map((cat, idx) => (
             <div key={cat.name} className="bg-gray-50 dark:bg-white/5 rounded-[2rem] p-5 border border-gray-100 dark:border-white/10 flex flex-col gap-3">
               <div className="flex justify-between items-start">
                  <span className="text-[11px] font-black text-gray-900 dark:text-white uppercase tracking-tight truncate pr-2">{cat.name}</span>
                  <span className="text-[16px] font-black text-blue-600 dark:text-blue-400">{cat.count}</span>
               </div>
               <div className="w-full h-1.5 bg-white dark:bg-white/10 rounded-full overflow-hidden">
                 <div 
                   className={`h-full bg-gradient-to-r ${cat.color} transition-all duration-1000 ease-out`}
                   style={{ width: isMounted ? '100%' : '0%', animationDelay: `${400 + idx * 100}ms` }}
                 />
               </div>
             </div>
           ))}
        </div>
      </div>

      {/* Smart Motivation Card */}
      <div className="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-[2.5rem] p-8 text-white shadow-xl animate-slide-up" style={{ animationDelay: '400ms' }}>
         <div className="flex items-center gap-4 mb-4">
           <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
           </div>
           <h4 className="text-lg font-black tracking-tight">AI Insight</h4>
         </div>
         <p className="text-sm font-bold text-white/80 leading-relaxed italic">
           {/* Fix for arithmetic errors at line 254 by casting LHS and RHS to number in the sort function */}
           "Your productivity peaks in the {Object.entries(stats.timeBlocks).sort((a,b) => (b[1] as number)-(a[1] as number))[0][0]}. Consider scheduling your High Priority tasks during this window for maximum efficiency."
         </p>
      </div>

    </div>
  );
};

export default StatsView;
