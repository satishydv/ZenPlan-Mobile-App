
import React, { useState, useMemo } from 'react';
import { Priority, Task } from '../types';

interface HomeViewProps {
  tasks: Task[];
  userAvatar: string;
  onOpenAddModal: () => void;
  onToggleTask: (id: string) => void;
  onReorderTasks: (newTasks: Task[]) => void;
  onSelectTask: (task: Task) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ tasks, userAvatar, onOpenAddModal, onToggleTask, onReorderTasks, onSelectTask }) => {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverTaskId, setDragOverTaskId] = useState<string | null>(null);

  const summary = {
    total: tasks.length,
    done: tasks.filter(t => t.isCompleted).length,
    pending: tasks.filter(t => !t.isCompleted).length,
  };

  const taskGradients = [
    'bg-gradient-to-br from-[#FFF8D6] to-[#FDF2B3] dark:from-[#FFF8D6]/10 dark:to-[#FDF2B3]/5 border-[#FBE89F] dark:border-[#FBE89F]/20', 
    'bg-gradient-to-br from-[#F5E6FF] to-[#EBDDFF] dark:from-[#F5E6FF]/10 dark:to-[#EBDDFF]/5 border-[#DCC7FF] dark:border-[#DCC7FF]/20', 
    'bg-gradient-to-br from-[#E6FFFA] to-[#B3FDE4] dark:from-[#E6FFFA]/10 dark:to-[#B3FDE4]/5 border-[#8EF7D6] dark:border-[#8EF7D6]/20', 
    'bg-gradient-to-br from-[#E0F2FE] to-[#BAE6FD] dark:from-[#E0F2FE]/10 dark:to-[#BAE6FD]/5 border-[#93C5FD] dark:border-[#93C5FD]/20', 
    'bg-gradient-to-br from-[#FFF1F2] to-[#FFE4E6] dark:from-[#FFF1F2]/10 dark:to-[#FFE4E6]/5 border-[#FDA4AF] dark:border-[#FDA4AF]/20', 
  ];

  const summaryConfigs = [
    { label: 'Total', value: summary.total, gradient: 'bg-gradient-to-br from-[#E0F2FE] to-[#BAE6FD] dark:from-blue-500/10 dark:to-blue-600/5 border-[#BAE6FD]/30 dark:border-blue-500/20', textColor: 'text-blue-700 dark:text-blue-300' },
    { label: 'Done', value: summary.done, gradient: 'bg-gradient-to-br from-[#E6FFFA] to-[#B3FDE4] dark:from-emerald-500/10 dark:to-emerald-600/5 border-[#B3FDE4]/30 dark:border-emerald-500/20', textColor: 'text-emerald-700 dark:text-emerald-300' },
    { label: 'Pending', value: summary.pending, gradient: 'bg-gradient-to-br from-[#FFF8D6] to-[#FDF2B3] dark:from-amber-500/10 dark:to-amber-600/5 border-[#FDF2B3]/30 dark:border-amber-500/20', textColor: 'text-amber-700 dark:text-amber-300' }
  ];

  const getPriorityStyles = (p: Priority) => {
    switch (p) {
      case 'High': return 'bg-white/40 dark:bg-white/5 text-red-600 dark:text-red-400 border-red-200/50 dark:border-red-500/20';
      case 'Medium': return 'bg-white/40 dark:bg-white/5 text-orange-600 dark:text-orange-400 border-orange-200/50 dark:border-orange-500/20';
      case 'Low': return 'bg-white/40 dark:bg-white/5 text-blue-600 dark:text-blue-400 border-blue-200/50 dark:border-blue-500/20';
    }
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedTaskId(id);
    e.dataTransfer.effectAllowed = 'move';
    const img = new Image();
    img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    e.dataTransfer.setDragImage(img, 0, 0);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    if (draggedTaskId !== id) {
      setDragOverTaskId(id);
    }
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedTaskId || draggedTaskId === targetId) {
      setDraggedTaskId(null);
      setDragOverTaskId(null);
      return;
    }
    const newTasks = [...tasks];
    const draggedIdx = newTasks.findIndex(t => t.id === draggedTaskId);
    const targetIdx = newTasks.findIndex(t => t.id === targetId);
    const [removed] = newTasks.splice(draggedIdx, 1);
    newTasks.splice(targetIdx, 0, removed);
    onReorderTasks(newTasks);
    setDraggedTaskId(null);
    setDragOverTaskId(null);
  };

  // Logic to detect sub-tasks in description
  const detectSubtasks = (desc: string) => {
    if (!desc) return 0;
    // Count commas, hyphens followed by space, or bullet points
    const items = desc.split(/[,\n•*-]/).filter(i => i.trim().length > 1);
    return items.length > 1 ? items.length : 0;
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto hide-scrollbar px-6 pt-10 pb-32 transition-colors duration-500">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm flex items-center justify-center overflow-hidden">
             <img src={userAvatar} alt="avatar" className="w-10 h-10 object-cover rounded-lg" />
          </div>
          <p className="text-[13px] font-bold text-gray-500 dark:text-gray-400">Today</p>
        </div>
        <button 
          onClick={onOpenAddModal}
          className="bg-black dark:bg-white dark:text-black text-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.15)] active:scale-90 transition-all"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>

      <h1 className="text-[34px] font-black mb-8 leading-tight tracking-tight">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-blue-500 to-emerald-500">
          My Tasks
        </span>
      </h1>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {summaryConfigs.map((card, idx) => (
          <div 
            key={idx} 
            className={`${card.gradient} rounded-[1.8rem] p-4 flex flex-col items-center justify-center border shadow-[0_8px_20px_rgba(0,0,0,0.02)] animate-slide-up`} 
            style={{animationDelay: `${idx * 100}ms`}}
          >
            <span className={`text-[11px] font-bold ${card.textColor} opacity-60 mb-1 uppercase tracking-wider`}>{card.label}</span>
            <span className={`text-[24px] font-black ${card.textColor}`}>{card.value}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-8">
        <div className="flex-1 bg-gray-100/60 dark:bg-white/5 rounded-[1.5rem] flex items-center px-5 py-4 transition-colors">
          <svg className="text-gray-400 dark:text-gray-500 mr-3" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input 
            type="text" 
            placeholder="Search tasks..." 
            className="bg-transparent border-none outline-none text-[15px] w-full placeholder:text-gray-400 dark:text-white font-bold" 
          />
        </div>
        <button className="bg-gray-100/60 dark:bg-white/5 w-14 h-14 rounded-[1.5rem] flex items-center justify-center text-gray-800 dark:text-gray-400 transition-colors">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="6" x2="18" y1="12" y2="12"/><line x1="8" x2="16" y1="18" y2="18"/></svg>
        </button>
      </div>

      <div className="flex flex-col gap-5">
        {tasks.map((task, idx) => {
          const isDragging = draggedTaskId === task.id;
          const isOver = dragOverTaskId === task.id;
          const subtaskCount = detectSubtasks(task.description);
          
          return (
            <div 
              key={task.id} 
              draggable
              onDragStart={(e) => handleDragStart(e, task.id)}
              onDragOver={(e) => handleDragOver(e, task.id)}
              onDrop={(e) => handleDrop(e, task.id)}
              onDragEnd={() => { setDraggedTaskId(null); setDragOverTaskId(null); }}
              onClick={() => onSelectTask(task)}
              className={`
                ${taskGradients[idx % taskGradients.length]} 
                rounded-[2.2rem] p-6 shadow-[0_15px_35px_-10px_rgba(0,0,0,0.08)] 
                border flex flex-col gap-4 animate-slide-up group hover:scale-[1.02] 
                transition-all duration-300 relative overflow-hidden 
                ${task.isCompleted ? 'opacity-70 grayscale-[0.2]' : ''}
                ${isDragging ? 'opacity-20 scale-95 border-dashed border-black/40 dark:border-white/40' : ''}
                ${isOver ? 'ring-4 ring-black/10 dark:ring-white/10 scale-105 z-20 shadow-2xl' : ''}
                cursor-pointer
              `} 
              style={{animationDelay: `${idx * 150}ms`}}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 dark:bg-white/5 blur-2xl rounded-full -mr-10 -mt-10 pointer-events-none" />
              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-start gap-4">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onToggleTask(task.id); }}
                    className={`mt-1 w-8 h-8 rounded-full border-[2.5px] flex items-center justify-center transition-all cursor-pointer ${task.isCompleted ? 'bg-black dark:bg-white border-black dark:border-white shadow-lg scale-105' : 'border-black/10 dark:border-white/10 bg-white/20 dark:bg-white/5 hover:border-black dark:hover:border-white'}`}
                  >
                    {task.isCompleted && (
                      <div className="animate-pop">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={document.documentElement.classList.contains('dark') ? 'black' : 'white'} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                    )}
                  </button>
                  <div className="flex flex-col gap-1 pr-4">
                    <h3 className={`font-black text-[18px] leading-tight tracking-tight transition-all duration-300 ${task.isCompleted ? 'text-black/30 dark:text-white/20 line-through' : 'text-black/90 dark:text-white/90'}`}>{task.title}</h3>
                    <p className="text-[13px] text-black/60 dark:text-white/50 font-bold leading-relaxed">{task.description}</p>
                    
                    {/* Visual Progress Indicator for Sub-tasks */}
                    {subtaskCount > 0 && (
                      <div className="mt-3 flex flex-col gap-1.5 animate-in fade-in duration-500">
                        <div className="flex justify-between items-center px-0.5">
                          <span className="text-[10px] font-black uppercase tracking-widest text-black/40 dark:text-white/40">
                            {subtaskCount} Subtasks
                          </span>
                          <span className="text-[10px] font-black text-black/60 dark:text-white/60">
                            {task.isCompleted ? '100%' : 'Ready'}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-black dark:bg-white rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${task.isCompleted ? 'w-full shadow-[0_0_10px_rgba(0,0,0,0.2)] dark:shadow-[0_0_10px_rgba(255,255,255,0.2)]' : 'w-0'}`}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1 relative z-10 transition-opacity duration-300">
                <span className="px-4 py-1.5 border text-[11px] font-black rounded-full shadow-sm tracking-wide bg-white/50 dark:bg-white/5 border-white/60 dark:border-white/10 text-black/70 dark:text-white/70">
                  {task.category}
                </span>
                <span className={`px-4 py-1.5 border text-[11px] font-black rounded-full shadow-sm flex items-center gap-1.5 tracking-wide ${getPriorityStyles(task.priority)}`}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>
                  {task.priority}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomeView;
