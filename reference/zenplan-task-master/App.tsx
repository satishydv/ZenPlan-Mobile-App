
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HomeView from './components/HomeView';
import CategoriesView from './components/CategoriesView';
import ScheduleView from './components/ScheduleView';
import StatsView from './components/StatsView';
import SettingsView from './components/SettingsView';
import CreateTaskModal from './components/CreateTaskModal';
import TaskDetailsModal from './components/TaskDetailsModal';
import { ViewType, Task } from './types';
import { TASKS as INITIAL_TASKS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('Home');
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedDate, setPreselectedDate] = useState<string>('Today');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [userAvatar, setUserAvatar] = useState('https://api.dicebear.com/7.x/avataaars/svg?seed=Felix');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleOpenAddModal = (date?: string) => {
    setPreselectedDate(date || 'Today');
    setIsModalOpen(true);
  };

  const handleAddTask = (newTask: Omit<Task, 'id' | 'isCompleted'>) => {
    const task: Task = {
      ...newTask,
      id: Math.random().toString(36).substr(2, 9),
      isCompleted: false,
    };
    setTasks([task, ...tasks]);
    setIsModalOpen(false);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    setSelectedTask(updatedTask);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    setSelectedTask(null);
  };

  const toggleTaskCompletion = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t));
    if (selectedTask?.id === taskId) {
      setSelectedTask(prev => prev ? { ...prev, isCompleted: !prev.isCompleted } : null);
    }
  };

  const handleReorderTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
  };

  const renderView = () => {
    switch (currentView) {
      case 'Home':
        return (
          <HomeView 
            tasks={tasks} 
            userAvatar={userAvatar}
            onOpenAddModal={() => handleOpenAddModal()} 
            onToggleTask={toggleTaskCompletion} 
            onReorderTasks={handleReorderTasks}
            onSelectTask={setSelectedTask}
          />
        );
      case 'Categories':
        return (
          <CategoriesView 
            tasks={tasks} 
            onOpenAddModal={() => handleOpenAddModal()} 
            onToggleTask={toggleTaskCompletion} 
            onReorderTasks={handleReorderTasks}
            onSelectTask={setSelectedTask}
          />
        );
      case 'Schedule':
        return <ScheduleView tasks={tasks} onOpenAddModal={handleOpenAddModal} onSelectTask={setSelectedTask} />;
      case 'Stats':
        return <StatsView tasks={tasks} userAvatar={userAvatar} />;
      case 'Settings':
        return (
          <SettingsView 
            userAvatar={userAvatar} 
            onUpdateAvatar={setUserAvatar}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          />
        );
      default:
        return (
          <HomeView 
            tasks={tasks} 
            userAvatar={userAvatar}
            onOpenAddModal={() => handleOpenAddModal()} 
            onToggleTask={toggleTaskCompletion} 
            onReorderTasks={handleReorderTasks}
            onSelectTask={setSelectedTask}
          />
        );
    }
  };

  return (
    <div className="max-w-[430px] mx-auto h-screen bg-white dark:bg-[#0a0a0a] relative overflow-hidden flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.1)] ring-1 ring-gray-100 dark:ring-white/5 selection:bg-black dark:selection:bg-white selection:text-white dark:selection:text-black transition-colors duration-500">
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-5%] right-[-10%] w-[350px] h-[350px] bg-blue-100/40 dark:bg-blue-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[15%] left-[-20%] w-[450px] h-[450px] bg-purple-100/40 dark:bg-purple-500/10 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: '12s' }} />
      </div>

      <main className="flex-1 overflow-hidden relative">
        <div className="h-full pb-24">
          {renderView()}
        </div>
      </main>

      <Navigation currentView={currentView} setView={setCurrentView} />

      <CreateTaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddTask} 
        initialDate={preselectedDate}
      />

      <TaskDetailsModal 
        task={selectedTask}
        isOpen={selectedTask !== null}
        onClose={() => setSelectedTask(null)}
        onUpdate={handleUpdateTask}
        onDelete={handleDeleteTask}
        onToggleComplete={toggleTaskCompletion}
      />
    </div>
  );
};

export default App;
