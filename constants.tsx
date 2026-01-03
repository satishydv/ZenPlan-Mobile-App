import React from 'react';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { Category, Task } from './types';

export const CATEGORIES: Category[] = [
    { id: 'work', name: 'Work', icon: 'work', color: '#E0F2FE', totalTasks: 1, completedTasks: 1 }, // Simplfied colors for initial conversion
    { id: 'personal', name: 'Personal', icon: 'personal', color: '#F3E8FF', totalTasks: 1, completedTasks: 0 },
    { id: 'shopping', name: 'Shopping', icon: 'shopping', color: '#DCFCE7', totalTasks: 1, completedTasks: 0 },
    { id: 'health', name: 'Health', icon: 'health', color: '#FEE2E2', totalTasks: 1, completedTasks: 0 },
    { id: 'finance', name: 'Finance', icon: 'finance', color: '#FEF3C7', totalTasks: 0, completedTasks: 0 },
    { id: 'learning', name: 'Learning', icon: 'learning', color: '#FCE7F3', totalTasks: 1, completedTasks: 0 },
];

export const TASKS: Task[] = [
    {
        id: '1',
        title: 'Buy groceries',
        description: 'Weekly grocery shopping - milk, eggs, bread, and vegetables.',
        category: 'Shopping',
        priority: 'High',
        dueDate: 'Today',
        timeRange: '09:00 - 10:30',
        isCompleted: false,
    },
    {
        id: '2',
        title: 'Reply to emails',
        description: 'Catch up on outstanding client communications.',
        category: 'Work',
        priority: 'Medium',
        dueDate: 'Today',
        timeRange: '11:00 - 12:00',
        isCompleted: true,
    },
    {
        id: '3',
        title: 'Watch youtube tutorials',
        description: 'Learn new React techniques from advanced courses.',
        category: 'Learning',
        priority: 'Low',
        dueDate: 'Today',
        timeRange: '12:00 - 02:30',
        isCompleted: false,
    },
    {
        id: '4',
        title: 'Make lunch and dinner',
        description: 'Prepare meals for the family.',
        category: 'Personal',
        priority: 'Medium',
        dueDate: 'Today',
        timeRange: '03:00 - 06:30',
        isCompleted: false,
    }
];

export const HomeIcon = (props: any) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <Path d="M9 22V12h6v10" />
    </Svg>
);

export const CategoryIcon = (props: any) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <Path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-1.5" />
        <Path d="M3 10h18" />
        <Path d="M16 14h2" />
        <Path d="M16 18h2" />
    </Svg>
);

export const StatsIcon = (props: any) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <Line x1="18" x2="18" y1="20" y2="10" />
        <Line x1="12" x2="12" y1="20" y2="4" />
        <Line x1="6" x2="6" y1="20" y2="14" />
    </Svg>
);

export const ScheduleIcon = (props: any) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <Circle cx="12" cy="7" r="4" />
    </Svg>
);

export const SettingsIcon = (props: any) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <Circle cx="12" cy="12" r="3" />
        <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </Svg>
);
