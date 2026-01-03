
import React, { useState, useEffect } from 'react';
import { Priority, Task } from '../types';
import { CATEGORIES } from '../constants';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: Omit<Task, 'id' | 'isCompleted'>) => void;
  initialDate?: string;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ isOpen, onClose, onAdd, initialDate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [priority, setPriority] = useState<Priority>('Medium');
  const [dueDate, setDueDate] = useState('Today');

  useEffect(() => {
    if (initialDate) {
      setDueDate(initialDate);
    }
  }, [initialDate, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      title,
      description,
      category,
      priority,
      dueDate,
    });
    setTitle('');
    setDescription('');
    setCategory(CATEGORIES[0].name);
    setPriority('Medium');
    setDueDate('Today');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-4 bg-black/40 dark:bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
      <div 
        className="w-full max-w-[400px] bg-gradient-to-br from-[#F5E6FF] to-[#E0F2FE] dark:from-[#1a1a1a] dark:to-[#0f0f0f] rounded-[3rem] p-8 shadow-2xl animate-slide-up overflow-hidden relative border border-white/50 dark:border-white/10"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/20 dark:bg-white/5 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none" />

        <div className="flex justify-between items-center mb-8 relative z-10">
          <h2 className="text-3xl font-black tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-blue-500 to-emerald-500">
              New Task
            </span>
          </h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/50 dark:bg-white/10 flex items-center justify-center hover:bg-white dark:hover:bg-white/20 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="dark:text-white"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-black/40 dark:text-white/40 ml-2">Task Title</label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Design System Update"
              className="bg-white/80 dark:bg-white/5 backdrop-blur-md rounded-[1.5rem] px-5 py-4 border-none outline-none font-bold text-[#1a1a1a] dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600 shadow-inner"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-black/40 dark:text-white/40 ml-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe the task..."
              rows={2}
              className="bg-white/80 dark:bg-white/5 backdrop-blur-md rounded-[1.5rem] px-5 py-4 border-none outline-none font-bold text-[#1a1a1a] dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600 shadow-inner resize-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-black/40 dark:text-white/40 ml-2">Category</label>
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.name)}
                  className={`px-4 py-2 rounded-full text-[11px] font-black whitespace-nowrap transition-all border ${
                    category === cat.name 
                      ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' 
                      : 'bg-white/40 dark:bg-white/5 border-black/5 dark:border-white/10 text-black/60 dark:text-white/60'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 dark:text-white/40 ml-2">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="bg-white/80 dark:bg-white/5 backdrop-blur-md rounded-[1.2rem] px-4 py-3 border-none outline-none font-bold text-[#1a1a1a] dark:text-white shadow-inner appearance-none"
              >
                <option value="High" className="dark:bg-[#1a1a1a]">High</option>
                <option value="Medium" className="dark:bg-[#1a1a1a]">Medium</option>
                <option value="Low" className="dark:bg-[#1a1a1a]">Low</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 dark:text-white/40 ml-2">Due Date</label>
              <input
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                placeholder="Today"
                className="bg-white/80 dark:bg-white/5 backdrop-blur-md rounded-[1.2rem] px-4 py-3 border-none outline-none font-bold text-[#1a1a1a] dark:text-white shadow-inner"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 bg-black dark:bg-white text-white dark:text-black py-5 rounded-[2rem] font-black uppercase tracking-[0.2em] shadow-xl hover:shadow-2xl active:scale-[0.98] transition-all"
          >
            Create Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;
