
import React, { useState, useEffect } from 'react';
import { Priority, Task } from '../types';
import { CATEGORIES } from '../constants';

interface TaskDetailsModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (updatedTask: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({ task, isOpen, onClose, onUpdate, onDelete, onToggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState<Task | null>(null);

  useEffect(() => {
    if (task) {
      setEditedTask({ ...task });
      setIsEditing(false);
    }
  }, [task]);

  if (!isOpen || !task || !editedTask) return null;

  const handleSave = () => {
    if (editedTask) {
      onUpdate(editedTask);
      setIsEditing(false);
    }
  };

  const getPriorityColor = (p: Priority) => {
    switch (p) {
      case 'High': return 'text-red-500 bg-red-50 dark:bg-red-500/10 border-red-100 dark:border-red-500/20';
      case 'Medium': return 'text-orange-500 bg-orange-50 dark:bg-orange-500/10 border-orange-100 dark:border-orange-500/20';
      case 'Low': return 'text-blue-500 bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-500/20';
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center px-4 bg-black/60 backdrop-blur-md transition-all duration-300">
      <div 
        className="w-full max-w-[400px] bg-white dark:bg-[#111] rounded-[3rem] shadow-2xl overflow-hidden border border-white/50 dark:border-white/5 animate-slide-up"
      >
        {/* Header with Background Accent */}
        <div className={`h-32 relative flex items-end px-8 pb-6 bg-gradient-to-br from-[#F5E6FF] to-[#E0F2FE] dark:from-[#1a1a1a] dark:to-[#0f0f0f]`}>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 dark:bg-white/5 blur-3xl rounded-full -mr-20 -mt-20" />
          <div className="flex justify-between items-center w-full z-10">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Task Insight</h2>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/50 dark:bg-white/10 flex items-center justify-center hover:bg-white dark:hover:bg-white/20 transition-all active:scale-90"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="dark:text-white"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        </div>

        <div className="p-8 flex flex-col gap-6">
          {/* Main Info */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Title</label>
              {!isEditing && (
                <button onClick={() => setIsEditing(true)} className="text-[10px] font-black uppercase text-blue-500 tracking-widest hover:underline transition-all">Edit</button>
              )}
            </div>
            {isEditing ? (
              <input 
                value={editedTask.title} 
                onChange={e => setEditedTask({...editedTask, title: e.target.value})}
                className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl border-none outline-none font-black text-gray-900 dark:text-white text-lg"
              />
            ) : (
              <h3 className={`text-xl font-black text-gray-900 dark:text-white tracking-tight ${task.isCompleted ? 'line-through opacity-40' : ''}`}>{task.title}</h3>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Description</label>
            {isEditing ? (
              <textarea 
                value={editedTask.description} 
                onChange={e => setEditedTask({...editedTask, description: e.target.value})}
                className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl border-none outline-none font-bold text-gray-600 dark:text-gray-400 text-sm h-24 resize-none"
              />
            ) : (
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400 leading-relaxed">{task.description || "No description provided."}</p>
            )}
          </div>

          {/* Badges */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Category</label>
              {isEditing ? (
                <select 
                  value={editedTask.category} 
                  onChange={e => setEditedTask({...editedTask, category: e.target.value})}
                  className="bg-gray-50 dark:bg-white/5 p-3 rounded-xl border-none outline-none font-black text-[12px] text-gray-900 dark:text-white appearance-none"
                >
                  {CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              ) : (
                <div className="px-4 py-2 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-[12px] font-black text-gray-600 dark:text-gray-400 inline-block w-fit uppercase tracking-widest">
                  {task.category}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Priority</label>
              {isEditing ? (
                <select 
                  value={editedTask.priority} 
                  onChange={e => setEditedTask({...editedTask, priority: e.target.value as Priority})}
                  className="bg-gray-50 dark:bg-white/5 p-3 rounded-xl border-none outline-none font-black text-[12px] text-gray-900 dark:text-white appearance-none"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              ) : (
                <div className={`px-4 py-2 rounded-xl border text-[12px] font-black inline-block w-fit uppercase tracking-widest ${getPriorityColor(task.priority)}`}>
                  {task.priority}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Scheduled At</label>
             {isEditing ? (
              <input 
                value={editedTask.timeRange || ''} 
                placeholder="e.g. 09:00 - 10:30"
                onChange={e => setEditedTask({...editedTask, timeRange: e.target.value})}
                className="bg-gray-50 dark:bg-white/5 p-3 rounded-xl border-none outline-none font-black text-[12px] text-gray-900 dark:text-white"
              />
            ) : (
              <p className="text-sm font-black text-gray-800 dark:text-gray-200">{task.timeRange || 'Not specified'}</p>
            )}
          </div>

          {/* Footer Actions */}
          <div className="mt-4 flex flex-col gap-3">
            {isEditing ? (
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="py-4 bg-gray-100 dark:bg-white/5 rounded-2xl font-black text-[12px] uppercase tracking-widest text-gray-400"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="py-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-black text-[12px] uppercase tracking-widest shadow-lg"
                >
                  Save Changes
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => onToggleComplete(task.id)}
                  className={`w-full py-5 rounded-[1.8rem] font-black uppercase tracking-[0.2em] text-[13px] transition-all duration-300 shadow-lg ${task.isCompleted ? 'bg-emerald-500 text-white shadow-emerald-500/30' : 'bg-black dark:bg-white text-white dark:text-black'}`}
                >
                  {task.isCompleted ? 'Redo Task' : 'Complete Task'}
                </button>
                <button 
                  onClick={() => onDelete(task.id)}
                  className="w-full py-4 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] border border-rose-100 dark:border-rose-500/20 hover:bg-rose-100 transition-colors"
                >
                  Delete Permanently
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailsModal;
