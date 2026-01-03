import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    Dimensions,
    StatusBar,
    StyleSheet,
    View
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import CategoriesView from './components/CategoriesView';
import CreateTaskModal from './components/CreateTaskModal';
import HomeView from './components/HomeView';
import Navigation from './components/Navigation';
import ScheduleView from './components/ScheduleView';
import SettingsView from './components/SettingsView';
import StatsView from './components/StatsView';
import TaskDetailsModal from './components/TaskDetailsModal';
import { TASKS as INITIAL_TASKS } from './constants';
import { Task, ViewType } from './types';

const { width, height } = Dimensions.get('window');

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<ViewType>('Home');
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [preselectedDate, setPreselectedDate] = useState<string>('Today');
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [userAvatar, setUserAvatar] = useState('https://api.dicebear.com/7.x/avataaars/png?seed=Felix');
    const [isDarkMode, setIsDarkMode] = useState(false);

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
                        isDarkMode={isDarkMode}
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
                        isDarkMode={isDarkMode}
                    />
                );
            case 'Schedule':
                return (
                    <ScheduleView
                        tasks={tasks}
                        onOpenAddModal={handleOpenAddModal}
                        onSelectTask={setSelectedTask}
                        isDarkMode={isDarkMode}
                    />
                );
            case 'Stats':
                return <StatsView tasks={tasks} userAvatar={userAvatar} isDarkMode={isDarkMode} />;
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
                        isDarkMode={isDarkMode}
                    />
                );
        }
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView
                style={styles.container}
                edges={['top', 'left', 'right']}
            >
                <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

                {/* Background Glows (Aurora Effect) */}
                <LinearGradient
                    colors={isDarkMode ? ['rgba(59, 130, 246, 0.06)', 'rgba(59, 130, 246, 0)'] : ['rgba(59, 130, 246, 0.04)', 'rgba(59, 130, 246, 0)']}
                    style={styles.glow1}
                />
                <LinearGradient
                    colors={isDarkMode ? ['rgba(139, 92, 246, 0.06)', 'rgba(139, 92, 246, 0)'] : ['rgba(139, 92, 246, 0.04)', 'rgba(139, 92, 246, 0)']}
                    style={styles.glow2}
                />

                <View style={styles.mainContent}>
                    {renderView()}
                </View>

                <Navigation
                    currentView={currentView}
                    setView={setCurrentView}
                    isDarkMode={isDarkMode}
                />

                <CreateTaskModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onAdd={handleAddTask}
                    initialDate={preselectedDate}
                    isDarkMode={isDarkMode}
                />

                <TaskDetailsModal
                    task={selectedTask}
                    isOpen={selectedTask !== null}
                    onClose={() => setSelectedTask(null)}
                    onUpdate={handleUpdateTask}
                    onDelete={handleDeleteTask}
                    onToggleComplete={toggleTaskCompletion}
                    isDarkMode={isDarkMode}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    rootDark: {
        backgroundColor: '#050505',
    },
    container: {
        flex: 1,
    },
    mainContent: {
        flex: 1,
    },
    glow1: {
        position: 'absolute',
        top: -120,
        right: -120,
        width: 400,
        height: 400,
        borderRadius: 200,
    },
    glow2: {
        position: 'absolute',
        bottom: -20,
        left: -180,
        width: 500,
        height: 500,
        borderRadius: 250,
    }
});

export default App;
