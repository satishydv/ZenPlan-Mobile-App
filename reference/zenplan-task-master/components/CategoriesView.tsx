
import React, { useState, useMemo } from 'react';
import { CATEGORIES } from '../constants';
import { Task } from '../types';

const IconMap: Record<string, React.ReactNode> = {
  work: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  personal: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  shopping: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>,
  health: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
  finance: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  learning: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>,
};

const CategoryCardStyles: Record<string, { bg: string, flap: string, text: string, accent: string }> = {
  work: { 
    bg: 'from-[#BAE6FD] to-[#7DD3FC] dark:from-blue-900/40 dark:to-blue-800/40', 
    flap: 'from-[#BAE6FD]/80 to-[#7DD3FC]/80 dark:from-blue-800/60 dark:to-blue-700/60',
    text: 'text-[#0369A1] dark:text-blue-100',
    accent: 'bg-blue-500'
  },
  personal: { 
    bg: 'from-[#E9D5FF] to-[#D8B4FE] dark:from-purple-900/40 dark:to-purple-800/40', 
    flap: 'from-[#E9D5FF]/80 to-[#D8B4FE]/80 dark:from-purple-800/60 dark:to-purple-700/60',
    text: 'text-[#6B21A8] dark:text-purple-100',
    accent: 'bg-purple-500'
  },
  shopping: { 
    bg: 'from-[#BBF7D0] to-[#86EFAC] dark:from-emerald-900/40 dark:to-emerald-800/40', 
    flap: 'from-[#BBF7D0]/80 to-[#86EFAC]/80 dark:from-emerald-800/60 dark:to-emerald-700/60',
    text: 'text-[#166534] dark:text-emerald-100',
    accent: 'bg-emerald-500'
  },
  health: { 
    bg: 'from-[#FECACA] to-[#FCA5A5] dark:from-rose-900/40 dark:to-rose-800/40', 
    flap: 'from-[#FECACA]/80 to-[#FCA5A5]/80 dark:from-rose-800/60 dark:to-rose-700/60',
    text: 'text-[#991B1B] dark:text-rose-100',
    accent: 'bg-rose-500'
  },
  finance: { 
    bg: 'from-[#FDE68A] to-[#FCD34D] dark:from-amber-900/40 dark:to-amber-800/40', 
    flap: 'from-[#FDE68A]/80 to-[#FCD34D]/80 dark:from-amber-800/60 dark:to-amber-700/60',
    text: 'text-[#92400E] dark:text-amber-100',
    accent: 'bg-amber-500'
  },
  learning: { 
    bg: 'from-[#FBCFE8] to-[#F9A8D4] dark:from-pink-900/40 dark:to-pink-800/40', 
    flap: 'from-[#FBCFE8]/80 to-[#F9A8D4]/80 dark:from-pink-800/60 dark:to-pink-700/60',
    text: 'text-[#9D174D] dark:text-pink-100',
    accent: 'bg-pink-500'
  },
};

interface CategoriesViewProps {
  tasks: Task[];
  onOpenAddModal: () => void;
  onToggleTask: (id: string) => void;
  onReorderTasks: (newTasks: Task[]) => void;
  onSelectTask: (task: Task) => void;
}

const CategoriesView: React.FC<CategoriesViewProps> = ({ tasks, onOpenAddModal, onToggleTask, onReorderTasks, onSelectTask }) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const stats = useMemo(() => {
    return CATEGORIES.map(cat => {
      const catTasks = tasks.filter(t => t.category.toLowerCase() === cat.name.toLowerCase());
      return {
        ...cat,
        totalTasks: catTasks.length,
        completedTasks: catTasks.filter(t => t.isCompleted).length
      };
    });
  }, [tasks]);

  const selectedCategory = useMemo(() => 
    stats.find(c => c.id === selectedCategoryId),
  [selectedCategoryId, stats]);

  const filteredTasks = useMemo(() => 
    selectedCategory ? tasks.filter(t => t.category.toLowerCase() === selectedCategory.name.toLowerCase()) : [],
  [selectedCategory, tasks]);

  return (
    <div className="flex flex-col h-full overflow-y-auto hide-scrollbar px-6 pt-10 pb-32 transition-colors duration-500">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-10">
        <button 
          onClick={() => setSelectedCategoryId(null)}
          className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-white dark:border-white/10 shadow-sm flex items-center justify-center text-gray-800 dark:text-white active:scale-90 transition-all duration-300"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div className="text-center">
           <h1 className="text-2xl font-extrabold tracking-tight">
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-blue-500 to-emerald-500 uppercase tracking-widest">
               Vault
             </span>
           </h1>
           <p className="text-[11px] text-gray-400 font-bold uppercase tracking-[0.15em] mt-1">Organize your flow</p>
        </div>
        <button 
          onClick={onOpenAddModal}
          className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-white dark:border-white/10 shadow-sm flex items-center justify-center text-gray-800 dark:text-white active:scale-90 transition-all duration-300"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>

      {/* Grid of Folder Cards */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 mb-12">
        {stats.map((cat, idx) => {
          const style = CategoryCardStyles[cat.id];
          const isSelected = selectedCategoryId === cat.id;

          return (
            <div 
              key={cat.id} 
              className="relative animate-slide-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <button 
                onClick={() => setSelectedCategoryId(cat.id === selectedCategoryId ? null : cat.id)}
                className={`group relative w-full aspect-[1/1.2] flex flex-col transition-all duration-500 hover:-translate-y-1.5 ${isSelected ? 'scale-[1.05]' : 'scale-100'}`}
              >
                {/* Folder Body (Back Panel) */}
                <div className={`absolute top-0 left-0 w-[40%] h-[15%] bg-gradient-to-b ${style.bg} rounded-t-xl z-0 shadow-sm`} />
                <div className={`absolute top-[10%] inset-0 bg-gradient-to-br ${style.bg} rounded-2xl rounded-tl-none z-0 shadow-md`} />
                
                {/* Papers Inside */}
                <div className="absolute top-[15%] inset-x-4 h-[40%] flex justify-center items-end overflow-hidden z-[5]">
                   <div className="absolute bottom-0 w-[85%] h-full bg-white dark:bg-white/10 rounded-lg shadow-sm transform -rotate-3 transition-transform group-hover:-translate-y-2" />
                   <div className="absolute bottom-0 w-[85%] h-full bg-white/80 dark:bg-white/5 rounded-lg shadow-sm transform rotate-2 transition-transform group-hover:-translate-y-4" />
                   <div className="relative w-[90%] h-full bg-white dark:bg-white/20 rounded-lg shadow-md p-2 flex flex-col gap-1 transition-transform group-hover:-translate-y-1">
                      <div className="w-3/4 h-1.5 bg-gray-100 dark:bg-white/10 rounded-full" />
                      <div className="w-1/2 h-1.5 bg-gray-100 dark:bg-white/10 rounded-full" />
                      <div className="mt-auto flex justify-end">
                        <div className={`w-4 h-4 rounded-md ${style.accent} text-white flex items-center justify-center opacity-40`}>
                          {IconMap[cat.id]}
                        </div>
                      </div>
                   </div>
                </div>

                {/* Front Flap */}
                <div className={`absolute bottom-0 left-0 right-0 h-[70%] bg-gradient-to-br ${style.flap} backdrop-blur-md rounded-2xl z-10 shadow-[-2px_-4px_20px_rgba(0,0,0,0.03)] border-t border-white/40 flex flex-col p-5`}>
                   <div className="flex flex-col gap-1 opacity-20 my-auto">
                      <div className={`h-[1px] w-10 ${style.text} bg-current rounded-full`} />
                      <div className={`h-[1px] w-14 ${style.text} bg-current rounded-full`} />
                      <div className={`h-[1px] w-8 ${style.text} bg-current rounded-full`} />
                   </div>
                   <div className="mt-auto">
                      <h3 className={`font-black text-[16px] ${style.text} tracking-tight leading-none mb-1 text-left`}>
                        {cat.name}
                      </h3>
                   </div>
                </div>

                {isSelected && (
                  <div className="absolute -inset-2 border-2 border-black dark:border-white rounded-[1.8rem] z-20 pointer-events-none opacity-20" />
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected Category Task View */}
      {selectedCategory && (
        <div className="flex flex-col gap-6 animate-slide-up pb-10">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-extrabold tracking-tight text-[#1a1a1a] dark:text-white">
              {selectedCategory.name} Vault
            </h2>
            <div className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-white/80 dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm text-gray-500 dark:text-gray-400">
              {filteredTasks.length} ITEMS
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task, idx) => (
                <div 
                  key={task.id} 
                  onClick={() => onSelectTask(task)}
                  className={`
                    bg-white/80 dark:bg-white/5 backdrop-blur-md rounded-[2.2rem] p-5 shadow-[0_10px_25px_-10px_rgba(0,0,0,0.05)] 
                    border border-gray-50 dark:border-white/5 flex items-center gap-4 group hover:shadow-xl transition-all duration-300 
                    ${task.isCompleted ? 'opacity-60 grayscale-[0.3]' : ''}
                    cursor-pointer
                  `}
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <button 
                    onClick={(e) => { e.stopPropagation(); onToggleTask(task.id); }}
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-white/50 transition-all duration-500 hover:scale-105 active:scale-90 ${task.isCompleted ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' : CategoryCardStyles[selectedCategory.id].accent + ' text-white'}`}
                  >
                    {task.isCompleted ? (
                      <div className="animate-pop">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                    ) : (
                      IconMap[selectedCategory.id]
                    )}
                  </button>
                  <div className="flex flex-col flex-1 overflow-hidden">
                    <h4 className={`font-black text-[16px] leading-tight truncate transition-all duration-300 ${task.isCompleted ? 'text-gray-400 dark:text-gray-600 line-through' : 'text-[#1a1a1a] dark:text-white'}`}>
                      {task.title}
                    </h4>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
                      {task.timeRange || task.dueDate}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-12 bg-white/40 dark:bg-white/5 backdrop-blur-sm rounded-[3rem] border-dashed border-2 border-white/60 dark:border-white/10">
                <p className="text-sm font-black text-gray-400 dark:text-gray-600">Vault is empty</p>
                <button 
                  onClick={onOpenAddModal}
                  className="mt-4 text-[11px] font-black uppercase tracking-widest text-black dark:text-white underline underline-offset-8"
                >
                  Store a Task
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoriesView;
