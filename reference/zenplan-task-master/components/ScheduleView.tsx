
import React, { useState, useMemo } from 'react';
import { Task } from '../types';

interface ScheduleViewProps {
  tasks: Task[];
  onOpenAddModal: (date?: string) => void;
  onSelectTask: (task: Task) => void;
}

const ScheduleView: React.FC<ScheduleViewProps> = ({ tasks, onOpenAddModal, onSelectTask }) => {
  const [viewMode, setViewMode] = useState<'timeline' | 'calendar'>('timeline');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isDatePickerModalOpen, setIsDatePickerModalOpen] = useState(false);
  const [selectedDateToAssign, setSelectedDateToAssign] = useState<number>(new Date().getDate());

  const dates = [
    { day: 'T', num: 1, active: true, color: 'bg-[#E0F2FE]', darkColor: 'dark:bg-blue-500/20', textColor: 'text-blue-600' }, 
    { day: 'F', num: 2, active: false, color: 'bg-[#F5E6FF]', darkColor: 'dark:bg-purple-500/20', textColor: 'text-purple-600' }, 
    { day: 'S', num: 3, active: false, color: 'bg-[#E6FFFA]', darkColor: 'dark:bg-teal-500/20', textColor: 'text-teal-600' }, 
    { day: 'S', num: 4, active: false, color: 'bg-[#FFF1F2]', darkColor: 'dark:bg-rose-500/20', textColor: 'text-rose-600' },   
    { day: 'M', num: 5, active: false, color: 'bg-[#FEF3C7]', darkColor: 'dark:bg-amber-500/20', textColor: 'text-amber-600' },  
    { day: 'T', num: 6, active: false, color: 'bg-[#FCE7F3]', darkColor: 'dark:bg-pink-500/20', textColor: 'text-pink-600' },   
  ];

  const pastelGradients = [
    'bg-gradient-to-br from-[#E0F2FE] to-[#BAE6FD] dark:from-[#0f172a] dark:to-[#1e293b] border-[#BAE6FD] dark:border-blue-500/20', 
    'bg-gradient-to-br from-[#F5E6FF] to-[#EBDDFF] dark:from-[#1e1b4b] dark:to-[#312e81] border-[#EBDDFF] dark:border-purple-500/20', 
    'bg-gradient-to-br from-[#E6FFFA] to-[#B3FDE4] dark:from-[#064e3b] dark:to-[#065f46] border-[#B3FDE4] dark:border-teal-500/20', 
    'bg-gradient-to-br from-[#FFF1F2] to-[#FFE4E6] dark:from-[#4c0519] dark:to-[#831843] border-[#FFE4E6] dark:border-rose-500/20', 
  ];

  const daysInMonth = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    return new Date(year, month + 1, 0).getDate();
  }, [currentDate]);

  const firstDayOfMonth = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    return new Date(year, month, 1).getDay();
  }, [currentDate]);

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  const handleAssignTask = () => {
    const dateStr = `${monthName} ${selectedDateToAssign}, ${year}`;
    setIsDatePickerModalOpen(false);
    onOpenAddModal(dateStr);
  };

  const changeMonth = (offset: number) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + offset);
    setCurrentDate(newDate);
    // Reset selected day if it doesn't exist in the new month
    const newDaysInMonth = new Date(newDate.getFullYear(), newDate.getMonth() + 1, 0).getDate();
    if (selectedDateToAssign > newDaysInMonth) {
      setSelectedDateToAssign(newDaysInMonth);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto hide-scrollbar px-6 pt-10 pb-32 bg-white dark:bg-[#050505] transition-colors duration-500">
      {/* Refined Header */}
      <div className="flex justify-between items-center mb-10">
        <button className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm flex items-center justify-center text-gray-800 dark:text-white active:scale-90 transition-all">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span className="text-[14px] font-black uppercase tracking-[0.3em] text-[#8E9092] dark:text-[#5E6062] text-center">Schedule</span>
        <button 
          onClick={() => setIsDatePickerModalOpen(true)}
          className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm flex items-center justify-center text-gray-800 dark:text-white active:scale-90 transition-all"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>
        </button>
      </div>

      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-[42px] leading-tight tracking-tight font-black">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-blue-500 to-emerald-500">
            {viewMode === 'timeline' ? "Today's tasks" : "Full View"}
          </span>
        </h1>
        
        <div className="flex p-1.5 bg-gray-50 dark:bg-white/5 rounded-[2rem] border border-gray-100 dark:border-white/10 w-fit">
          <button 
            onClick={() => setViewMode('timeline')}
            className={`px-6 py-2.5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest transition-all duration-500 ${viewMode === 'timeline' ? 'bg-white dark:bg-white/10 shadow-md text-black dark:text-white' : 'text-gray-400'}`}
          >
            Timeline
          </button>
          <button 
            onClick={() => setViewMode('calendar')}
            className={`px-6 py-2.5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest transition-all duration-500 ${viewMode === 'calendar' ? 'bg-white dark:bg-white/10 shadow-md text-black dark:text-white' : 'text-gray-400'}`}
          >
            Calendar
          </button>
        </div>
      </div>

      {viewMode === 'timeline' ? (
        <div className="animate-in fade-in slide-in-from-left-4 duration-500">
          <div className="flex justify-between items-center mb-10 py-2 gap-2">
            {dates.map((d, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2">
                 {d.active ? (
                   <div className="relative flex flex-col items-center">
                     <div className="absolute inset-[-8px] border-[2.5px] border-dashed border-blue-500/40 dark:border-blue-400/40 rounded-full animate-spin-slow" style={{ animationDuration: '10s' }} />
                     <span className="text-[11px] font-black text-gray-800 dark:text-white mb-1 tracking-tighter">{d.day}</span>
                     <div className="w-12 h-12 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-black text-[17px] shadow-xl z-10">
                       {d.num}
                     </div>
                   </div>
                 ) : (
                   <div className="flex flex-col items-center">
                     <span className="text-[11px] font-black text-gray-300 dark:text-gray-600 mb-1 tracking-tighter">{d.day}</span>
                     <div className={`w-12 h-12 rounded-full ${d.color} ${d.darkColor} flex items-center justify-center font-bold text-[17px] ${d.textColor} transition-all hover:scale-105 shadow-sm`}>
                       {d.num}
                     </div>
                   </div>
                 )}
              </div>
            ))}
          </div>

          <div className="flex justify-end mb-4">
            <button 
              onClick={() => onOpenAddModal()}
              className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all z-10"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          </div>

          <div className="relative flex flex-col gap-8 pl-14 mt-4">
            <div className="absolute left-4 top-4 bottom-0 w-[2px] bg-gradient-to-b from-gray-100 via-gray-100 to-transparent dark:from-white/10 dark:via-white/5 dark:to-transparent" />
            
            {tasks.map((task, idx) => {
              const startTime = task.timeRange?.split(' - ')[0] || '9am';
              const gradient = pastelGradients[idx % pastelGradients.length];
              
              return (
                <div key={task.id} className="relative animate-slide-up" style={{ animationDelay: `${idx * 150}ms` }}>
                  <div className="absolute -left-14 top-6 flex items-center gap-3">
                    <span className="text-[11px] font-black text-gray-400 dark:text-gray-600 uppercase">{startTime}</span>
                    <div className="w-[10px] h-[10px] rounded-full bg-white dark:bg-[#050505] border-[2.5px] border-gray-400 dark:border-gray-500 z-10" />
                  </div>

                  <div 
                    onClick={() => onSelectTask(task)}
                    className={`${gradient} rounded-[2.5rem] p-6 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] border-t border-l flex items-center justify-between group hover:scale-[1.02] transition-all duration-300 cursor-pointer`}
                  >
                    <div className="flex flex-col gap-1.5">
                      <h3 className={`font-black text-[18px] tracking-tight leading-none transition-opacity duration-300 ${task.isCompleted ? 'text-black/30 dark:text-white/20 line-through' : 'text-black/90 dark:text-white'}`}>
                        {task.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${task.isCompleted ? 'bg-black/10 dark:bg-white/10' : 'bg-black/20 dark:bg-white/40'}`} />
                        <span className={`text-[12px] font-bold italic ${task.isCompleted ? 'text-black/20 dark:text-white/20' : 'text-black/40 dark:text-white/60'}`}>
                          {task.timeRange || '09:00 - 10:30'}
                        </span>
                      </div>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-white/30 dark:bg-white/10 backdrop-blur-md flex items-center justify-center text-black/40 dark:text-white/60 hover:text-black dark:hover:text-white transition-all">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
          <div className="bg-gray-50 dark:bg-white/5 rounded-[3rem] p-8 border border-gray-100 dark:border-white/10 shadow-sm">
            <div className="flex items-center justify-between mb-8 px-2">
              <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">
                {monthName} <span className="text-gray-300 dark:text-gray-600">{year}</span>
              </h2>
              <div className="flex gap-2">
                <button onClick={() => changeMonth(-1)} className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 shadow-sm border border-gray-100 dark:border-white/10 flex items-center justify-center text-gray-400 active:scale-95 transition-all">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                <button onClick={() => changeMonth(1)} className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 shadow-sm border border-gray-100 dark:border-white/10 flex items-center justify-center text-gray-400 active:scale-95 transition-all">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6"/></svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 mb-4">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                <div key={day} className="text-center text-[10px] font-black text-gray-300 dark:text-gray-700 uppercase tracking-widest">{day}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-4">
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth() && currentDate.getFullYear() === new Date().getFullYear();
                const hasTasks = tasks.some(t => t.dueDate.toLowerCase().includes(day.toString()) && t.dueDate.toLowerCase().includes(monthName.toLowerCase()));

                return (
                  <div key={day} className="aspect-square flex flex-col items-center justify-center relative group">
                    <div className={`
                      w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-black transition-all duration-300 cursor-pointer
                      ${isToday 
                        ? 'bg-black dark:bg-white text-white dark:text-black shadow-xl scale-110' 
                        : 'text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-white/10'}
                    `}>
                      {day}
                    </div>
                    {hasTasks && (
                      <div className="absolute bottom-1 flex gap-0.5">
                        <div className="w-1 h-1 rounded-full bg-blue-500" />
                        <div className="w-1 h-1 rounded-full bg-violet-500" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Date Picker Modal for Task Assignment */}
      {isDatePickerModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center px-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-[380px] bg-white dark:bg-[#111] rounded-[3rem] p-8 shadow-2xl animate-slide-up border border-white/50 dark:border-white/5 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full -mr-16 -mt-16" />
            
            <div className="flex justify-between items-center mb-8 relative z-10">
              <div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Assign Task</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mt-1">Choose a target date</p>
              </div>
              <button 
                onClick={() => setIsDatePickerModalOpen(false)}
                className="w-10 h-10 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center text-gray-400"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div className="bg-gray-50 dark:bg-white/5 rounded-[2rem] p-6 mb-8 border border-gray-100 dark:border-white/10">
              {/* Added Month Navigation in Modal */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-[13px] font-black text-gray-900 dark:text-white uppercase tracking-wider">{monthName} {year}</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => changeMonth(-1)}
                    className="w-8 h-8 rounded-lg bg-white dark:bg-white/10 flex items-center justify-center text-gray-400 border border-gray-100 dark:border-white/10 active:scale-90"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m15 18-6-6 6-6"/></svg>
                  </button>
                  <button 
                    onClick={() => changeMonth(1)}
                    className="w-8 h-8 rounded-lg bg-white dark:bg-white/10 flex items-center justify-center text-gray-400 border border-gray-100 dark:border-white/10 active:scale-90"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6"/></svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-y-2 text-center">
                {['S','M','T','W','T','F','S'].map((d, i) => (
                  <span key={i} className="text-[9px] font-black text-gray-300 dark:text-gray-600 mb-2">{d}</span>
                ))}
                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                  <div key={`empty-p-${i}`} className="aspect-square" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const isSelected = selectedDateToAssign === day;
                  return (
                    <button 
                      key={day} 
                      onClick={() => setSelectedDateToAssign(day)}
                      className={`aspect-square flex items-center justify-center text-[12px] font-black rounded-xl transition-all ${isSelected ? 'bg-black dark:bg-white text-white dark:text-black shadow-lg scale-110' : 'text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-white/10'}`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <button 
              onClick={handleAssignTask}
              className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-[13px] shadow-xl hover:shadow-2xl active:scale-95 transition-all"
            >
              Assign to {monthName.substring(0, 3)} {selectedDateToAssign}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleView;
