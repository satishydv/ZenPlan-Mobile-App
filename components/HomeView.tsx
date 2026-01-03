import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
    Dimensions,
    Image as RNImage,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Svg, { Circle, Defs, Line, Path, Polyline, Stop, LinearGradient as SvgLinearGradient, Text as SvgText } from 'react-native-svg';
import { Priority, Task } from '../types';

interface HomeViewProps {
    tasks: Task[];
    userAvatar: string;
    onOpenAddModal: () => void;
    onToggleTask: (id: string) => void;
    onReorderTasks: (newTasks: Task[]) => void;
    onSelectTask: (task: Task) => void;
    isDarkMode: boolean;
}

const { width } = Dimensions.get('window');

const HomeView: React.FC<HomeViewProps> = ({
    tasks,
    userAvatar,
    onOpenAddModal,
    onToggleTask,
    onReorderTasks,
    onSelectTask,
    isDarkMode
}) => {
    const summary = {
        total: tasks.length,
        done: tasks.filter(t => t.isCompleted).length,
        pending: tasks.filter(t => !t.isCompleted).length,
    };

    const taskGradients = [
        { colors: ['#FFF8D6', '#FDF2B3'], border: '#FBE89F' },
        { colors: ['#F5E6FF', '#EBDDFF'], border: '#DCC7FF' },
        { colors: ['#E6FFFA', '#B3FDE4'], border: '#8EF7D6' },
        { colors: ['#E0F2FE', '#BAE6FD'], border: '#93C5FD' },
        { colors: ['#FFF1F2', '#FFE4E6'], border: '#FDA4AF' },
    ];

    const summaryConfigs: { label: string, value: number, colors: [string, string], textColor: string, darkColors: [string, string], darkText: string, darkBorder: string }[] = [
        {
            label: 'Total',
            value: summary.total,
            colors: ['#E0F2FE', '#BAE6FD'],
            textColor: '#1D4ED8',
            darkColors: ['rgba(59,130,246,0.12)', 'rgba(59,130,246,0.06)'],
            darkText: '#93C5FD',
            darkBorder: 'rgba(59,130,246,0.2)'
        },
        {
            label: 'Done',
            value: summary.done,
            colors: ['#E6FFFA', '#B3FDE4'],
            textColor: '#047857',
            darkColors: ['rgba(16,185,129,0.12)', 'rgba(16,185,129,0.06)'],
            darkText: '#6EE7B7',
            darkBorder: 'rgba(16,185,129,0.2)'
        },
        {
            label: 'Pending',
            value: summary.pending,
            colors: ['#FFF8D6', '#FDF2B3'],
            textColor: '#B45309',
            darkColors: ['rgba(245,158,11,0.12)', 'rgba(245,158,11,0.06)'],
            darkText: '#FCD34D',
            darkBorder: 'rgba(245,158,11,0.2)'
        }
    ];

    const getPriorityStyles = (p: Priority) => {
        switch (p) {
            case 'High': return { color: isDarkMode ? '#F87171' : '#DC2626', borderColor: 'rgba(239, 68, 68, 0.2)' };
            case 'Medium': return { color: isDarkMode ? '#FB923C' : '#EA580C', borderColor: 'rgba(249, 115, 22, 0.2)' };
            case 'Low': return { color: isDarkMode ? '#60A5FA' : '#2563EB', borderColor: 'rgba(37, 99, 235, 0.2)' };
        }
    };

    const detectSubtasks = (desc: string) => {
        if (!desc) return 0;
        const items = desc.split(/[,\n•*-]/).filter(i => i.trim().length > 1);
        return items.length > 1 ? items.length : 0;
    };

    return (
        <ScrollView
            style={[styles.container, isDarkMode && styles.containerDark]}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <View style={styles.avatarRow}>
                    <View style={[styles.avatarContainer, isDarkMode && styles.avatarContainerDark]}>
                        <RNImage source={{ uri: userAvatar }} style={styles.avatar} />
                    </View>
                    <Text style={[styles.dateText, isDarkMode && styles.dateTextDark]}>Today</Text>
                </View>
                <TouchableOpacity
                    onPress={onOpenAddModal}
                    activeOpacity={0.8}
                    style={[styles.addButton, isDarkMode && styles.addButtonDark]}
                >
                    <LinearGradient
                        colors={isDarkMode ? ['#FFFFFF', '#E5E7EB'] : ['#000000', '#1F2937']}
                        style={styles.addButtonGradient}
                    >
                        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "black" : "white"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <Line x1="12" y1="5" x2="12" y2="19" /><Line x1="5" y1="12" x2="19" y2="12" />
                        </Svg>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            <View style={styles.titleContainer}>
                <Svg height="60" width={width - 48}>
                    <Defs>
                        <SvgLinearGradient id="titleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <Stop offset="0%" stopColor="#7C3AED" />
                            <Stop offset="50%" stopColor="#3B82F6" />
                            <Stop offset="100%" stopColor="#10B981" />
                        </SvgLinearGradient>
                    </Defs>
                    <SvgText
                        fill="url(#titleGradient)"
                        fontSize="42"
                        fontWeight="900"
                        x="0"
                        y="45"
                        letterSpacing="-2"
                    >
                        My Tasks
                    </SvgText>
                </Svg>
            </View>

            <View style={styles.summaryGrid}>
                {summaryConfigs.map((card, idx) => (
                    <LinearGradient
                        key={idx}
                        colors={isDarkMode ? card.darkColors : card.colors}
                        style={[
                            styles.summaryCard,
                            isDarkMode && { borderColor: card.darkBorder }
                        ]}
                    >
                        <Text style={[styles.summaryLabel, { color: isDarkMode ? card.darkText : card.textColor }]}>{card.label}</Text>
                        <Text style={[styles.summaryValue, { color: isDarkMode ? card.darkText : card.textColor }]}>{card.value}</Text>
                    </LinearGradient>
                ))}
            </View>

            <View style={styles.searchRow}>
                <View style={[styles.searchBar, isDarkMode && styles.searchBarDark]}>
                    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <Circle cx="11" cy="11" r="8" /><Path d="m21 21-4.3-4.3" />
                    </Svg>
                    <TextInput
                        placeholder="Search tasks..."
                        placeholderTextColor="#9CA3AF"
                        style={[styles.searchInput, isDarkMode && styles.searchInputDark]}
                    />
                </View>
                <TouchableOpacity style={[styles.filterButton, isDarkMode && styles.filterButtonDark]}>
                    <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "#9CA3AF" : "#1F2937"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <Line x1="4" x2="20" y1="6" y2="6" /><Line x1="6" x2="18" y1="12" y2="12" /><Line x1="8" x2="16" y1="18" y2="18" />
                    </Svg>
                </TouchableOpacity>
            </View>

            <View style={styles.taskList}>
                {tasks.map((task, idx) => {
                    const subtaskCount = detectSubtasks(task.description);
                    const gradient = taskGradients[idx % taskGradients.length];
                    const priorityStyle = getPriorityStyles(task.priority);

                    return (
                        <TouchableOpacity
                            key={task.id}
                            onPress={() => onSelectTask(task)}
                            activeOpacity={0.9}
                            style={[
                                styles.taskCardContainer,
                                task.isCompleted && styles.taskCompleted
                            ]}
                        >
                            <LinearGradient
                                colors={isDarkMode ? [
                                    gradient.colors[0].replace('#', 'rgba(') === gradient.colors[0] ? 'rgba(255,255,255,0.08)' :
                                        (idx === 0 ? 'rgba(255,248,214,0.1)' :
                                            idx === 1 ? 'rgba(245,230,255,0.1)' :
                                                idx === 2 ? 'rgba(230,255,250,0.1)' :
                                                    idx === 3 ? 'rgba(224,242,254,0.1)' :
                                                        'rgba(255,241,242,0.1)'),
                                    idx === 0 ? 'rgba(253,242,179,0.05)' :
                                        idx === 1 ? 'rgba(235,221,255,0.05)' :
                                            idx === 2 ? 'rgba(179,253,228,0.05)' :
                                                idx === 3 ? 'rgba(186,230,253,0.05)' :
                                                    'rgba(255,228,230,0.05)'
                                ] : [gradient.colors[0], gradient.colors[1]]}
                                style={[
                                    styles.taskCard,
                                    {
                                        borderColor: isDarkMode ?
                                            (idx === 0 ? 'rgba(251,232,159,0.2)' :
                                                idx === 1 ? 'rgba(220,199,255,0.2)' :
                                                    idx === 2 ? 'rgba(142,247,214,0.2)' :
                                                        idx === 3 ? 'rgba(147,197,253,0.2)' :
                                                            'rgba(253,164,175,0.2)') : gradient.border
                                    }
                                ]}
                            >


                                <View style={styles.taskHeader}>
                                    <TouchableOpacity
                                        onPress={() => onToggleTask(task.id)}
                                        style={[
                                            styles.checkbox,
                                            task.isCompleted ? (isDarkMode ? styles.checkboxCheckedDark : styles.checkboxChecked) : styles.checkboxUnchecked
                                        ]}
                                    >
                                        {task.isCompleted && (
                                            <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "black" : "white"} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                                <Polyline points="20 6 9 17 4 12" />
                                            </Svg>
                                        )}
                                    </TouchableOpacity>
                                    <View style={styles.taskContent}>
                                        <Text style={[
                                            styles.taskTitle,
                                            isDarkMode && styles.taskTitleDark,
                                            task.isCompleted && styles.taskTitleCompleted
                                        ]}>
                                            {task.title}
                                        </Text>
                                        <Text style={[styles.taskDescription, isDarkMode && styles.taskDescriptionDark]}>
                                            {task.description}
                                        </Text>

                                        {subtaskCount > 0 && (
                                            <View style={styles.subtasksContainer}>
                                                <View style={styles.subtaskInfo}>
                                                    <Text style={[styles.subtaskLabel, isDarkMode && styles.subtaskLabelDark]}>{subtaskCount} Subtasks</Text>
                                                    <Text style={[styles.subtaskStatus, isDarkMode && styles.subtaskStatusDark]}>{task.isCompleted ? '100%' : 'Ready'}</Text>
                                                </View>
                                                <View style={[styles.progressBar, isDarkMode && styles.progressBarDark]}>
                                                    <View
                                                        style={[
                                                            styles.progressFill,
                                                            isDarkMode ? styles.progressFillDark : { backgroundColor: '#000000' },
                                                            { width: task.isCompleted ? '100%' : '0%' }
                                                        ]}
                                                    />
                                                </View>
                                            </View>
                                        )}
                                    </View>
                                </View>
                                <View style={styles.tagsRow}>
                                    <View style={[styles.tag, isDarkMode && styles.tagDark]}>
                                        <Text style={[styles.tagText, isDarkMode && styles.tagTextDark]}>{task.category}</Text>
                                    </View>
                                    <View style={[styles.tag, isDarkMode && styles.tagDark, { borderColor: priorityStyle.borderColor }]}>
                                        <Text style={[styles.tagText, { color: priorityStyle.color }]}>{task.priority}</Text>
                                    </View>
                                </View>
                            </LinearGradient>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    containerDark: {
        backgroundColor: 'transparent',
    },
    contentContainer: {
        paddingHorizontal: 24,
        paddingTop: 40,
        paddingBottom: 180,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    avatarContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    avatarContainerDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 8,
    },
    dateText: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#6B7280',
    },
    dateTextDark: {
        color: '#9CA3AF',
    },
    addButton: {
        width: 48,
        height: 48,
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 15,
    },
    addButtonDark: {
        backgroundColor: '#FFFFFF',
    },
    addButtonGradient: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    titleContainer: {
        marginBottom: 32,
    },
    title: {
        fontSize: 42,
        fontWeight: '900',
        letterSpacing: -2,
        color: '#6366F1',
    },
    summaryGrid: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
    summaryCard: {
        flex: 1,
        borderRadius: 32,
        padding: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.4)',
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 15,
    },
    summaryLabel: {
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        marginBottom: 4,
        opacity: 0.6,
    },
    summaryValue: {
        fontSize: 26,
        fontWeight: '900',
    },
    searchRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    searchBarDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    searchInput: {
        flex: 1,
        marginLeft: 12,
        fontSize: 15,
        fontWeight: 'bold',
        color: '#000000',
    },
    searchInputDark: {
        color: '#FFFFFF',
    },
    filterButton: {
        width: 60,
        height: 60,
        borderRadius: 24,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterButtonDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    taskList: {
        gap: 20,
    },
    taskCardContainer: {
        borderRadius: 40,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.1,
        shadowRadius: 25,
    },
    taskCard: {
        borderRadius: 40,
        padding: 28,
        borderWidth: 1,
        overflow: 'hidden',
    },

    taskCompleted: {
        opacity: 0.7,
        transform: [{ scale: 0.98 }],
    },
    taskHeader: {
        flexDirection: 'row',
        gap: 20,
        zIndex: 1,
    },
    checkbox: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 2.5,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 4,
    },
    checkboxUnchecked: {
        borderColor: 'rgba(0,0,0,0.1)',
        backgroundColor: 'rgba(255,255,255,0.4)',
    },
    checkboxChecked: {
        backgroundColor: '#000000',
        borderColor: '#000000',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    checkboxCheckedDark: {
        backgroundColor: '#FFFFFF',
        borderColor: '#FFFFFF',
    },
    taskContent: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 19,
        fontWeight: '900',
        color: '#111827',
        marginBottom: 6,
        letterSpacing: -0.5,
    },
    taskTitleDark: {
        color: '#FFFFFF',
    },
    taskTitleCompleted: {
        textDecorationLine: 'line-through',
        opacity: 0.4,
    },
    taskDescription: {
        fontSize: 14,
        fontWeight: '700',
        color: 'rgba(0,0,0,0.5)',
        lineHeight: 20,
    },
    taskDescriptionDark: {
        color: 'rgba(255,255,255,0.4)',
    },
    subtasksContainer: {
        marginTop: 16,
    },
    subtaskInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    subtaskLabel: {
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 1,
        color: 'rgba(0,0,0,0.3)',
    },
    subtaskLabelDark: {
        color: 'rgba(255,255,255,0.3)',
    },
    subtaskStatus: {
        fontSize: 10,
        fontWeight: '900',
        color: 'rgba(0,0,0,0.5)',
    },
    subtaskStatusDark: {
        color: 'rgba(255,255,255,0.5)',
    },
    progressBar: {
        height: 8,
        backgroundColor: 'rgba(0,0,0,0.05)',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    progressFill: {
        height: '100%',
        borderRadius: 4,
    },
    progressFillDark: {
        backgroundColor: '#FFFFFF',
    },
    tagsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginTop: 24,
        zIndex: 1,
    },
    tag: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 14,
        borderWidth: 1,
        backgroundColor: 'rgba(255,255,255,0.6)',
        borderColor: 'rgba(255,255,255,0.8)',
    },
    tagDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    tagText: {
        fontSize: 11,
        fontWeight: '900',
        color: 'rgba(0,0,0,0.6)',
        letterSpacing: 0.5,
    },
    tagTextDark: {
        color: 'rgba(255,255,255,0.6)',
    }
});

export default HomeView;
