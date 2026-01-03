import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo, useState } from 'react';
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Svg, { Circle, Defs, Line, Path, Polyline, Rect, Stop, LinearGradient as SvgLinearGradient, Text as SvgText } from 'react-native-svg';
import { CATEGORIES } from '../constants';
import { Task } from '../types';

const { width } = Dimensions.get('window');

const IconMap: Record<string, (color: string) => React.ReactNode> = {
    work: (color) => (
        <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <Rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
            <Path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </Svg>
    ),
    personal: (color) => (
        <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <Circle cx="12" cy="7" r="4" />
        </Svg>
    ),
    shopping: (color) => (
        <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <Circle cx="8" cy="21" r="1" /><Circle cx="19" cy="21" r="1" />
            <Path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </Svg>
    ),
    health: (color) => (
        <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </Svg>
    ),
    finance: (color) => (
        <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <Line x1="12" x2="12" y1="2" y2="22" /><Path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </Svg>
    ),
    learning: (color) => (
        <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" /><Path d="M8 7h6" /><Path d="M8 11h8" />
        </Svg>
    ),
};

const CategoryCardStyles: Record<string, {
    bg: [string, string],
    flap: [string, string],
    text: string,
    accent: string,
    darkBg: [string, string],
    darkFlap: [string, string]
}> = {
    work: {
        bg: ['#BAE6FD', '#7DD3FC'],
        flap: ['#BAE6FDCC', '#7DD3FCCC'],
        text: '#0369A1',
        accent: '#3B82F6',
        darkBg: ['rgba(59,130,246,0.3)', 'rgba(59,130,246,0.2)'],
        darkFlap: ['rgba(59,130,246,0.5)', 'rgba(59,130,246,0.4)']
    },
    personal: {
        bg: ['#E9D5FF', '#D8B4FE'],
        flap: ['#E9D5FFCC', '#D8B4FECC'],
        text: '#6B21A8',
        accent: '#A855F7',
        darkBg: ['rgba(139,92,246,0.3)', 'rgba(139,92,246,0.2)'],
        darkFlap: ['rgba(139,92,246,0.5)', 'rgba(139,92,246,0.4)']
    },
    shopping: {
        bg: ['#BBF7D0', '#86EFAC'],
        flap: ['#BBF7D0CC', '#86EFACCC'],
        text: '#166534',
        accent: '#10B981',
        darkBg: ['rgba(16,185,129,0.3)', 'rgba(16,185,129,0.2)'],
        darkFlap: ['rgba(16,185,129,0.5)', 'rgba(16,185,129,0.4)']
    },
    health: {
        bg: ['#FECACA', '#FCA5A5'],
        flap: ['#FECACACC', '#FCA5A5CC'],
        text: '#991B1B',
        accent: '#F43F5E',
        darkBg: ['rgba(244,63,94,0.3)', 'rgba(244,63,94,0.2)'],
        darkFlap: ['rgba(244,63,94,0.5)', 'rgba(244,63,94,0.4)']
    },
    finance: {
        bg: ['#FDE68A', '#FCD34D'],
        flap: ['#FDE68ACC', '#FCD34DCC'],
        text: '#92400E',
        accent: '#F59E0B',
        darkBg: ['rgba(245,158,11,0.3)', 'rgba(245,158,11,0.2)'],
        darkFlap: ['rgba(245,158,11,0.5)', 'rgba(245,158,11,0.4)']
    },
    learning: {
        bg: ['#FBCFE8', '#F9A8D4'],
        flap: ['#FBCFE8CC', '#F9A8D4CC'],
        text: '#9D174D',
        accent: '#EC4899',
        darkBg: ['rgba(236,72,153,0.3)', 'rgba(236,72,153,0.2)'],
        darkFlap: ['rgba(236,72,153,0.5)', 'rgba(236,72,153,0.4)']
    },
};

interface CategoriesViewProps {
    tasks: Task[];
    onOpenAddModal: () => void;
    onToggleTask: (id: string) => void;
    onReorderTasks: (newTasks: Task[]) => void;
    onSelectTask: (task: Task) => void;
    isDarkMode: boolean;
}

const CategoriesView: React.FC<CategoriesViewProps> = ({
    tasks,
    onOpenAddModal,
    onToggleTask,
    onReorderTasks,
    onSelectTask,
    isDarkMode
}) => {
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
        <ScrollView
            style={[styles.container, isDarkMode && styles.containerDark]}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => setSelectedCategoryId(null)}
                    style={[styles.headerButton, isDarkMode && styles.headerButtonDark]}
                >
                    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "white" : "black"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <Path d="m15 18-6-6 6-6" />
                    </Svg>
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Svg height="45" width={150}>
                        <Defs>
                            <SvgLinearGradient id="vaultTitleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <Stop offset="0%" stopColor="#7C3AED" />
                                <Stop offset="50%" stopColor="#3B82F6" />
                                <Stop offset="100%" stopColor="#10B981" />
                            </SvgLinearGradient>
                        </Defs>
                        <SvgText
                            fill="url(#vaultTitleGradient)"
                            fontSize="32"
                            fontWeight="900"
                            x="75"
                            y="25"
                            textAnchor="middle"
                            letterSpacing="6"
                        >
                            VAULT
                        </SvgText>
                    </Svg>
                    <Text style={styles.headerSubtitle}>Organize your flow</Text>
                </View>
                <TouchableOpacity
                    onPress={onOpenAddModal}
                    style={[styles.headerButton, isDarkMode && styles.headerButtonDark]}
                >
                    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "white" : "black"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <Line x1="12" y1="5" x2="12" y2="19" /><Line x1="5" y1="12" x2="19" y2="12" />
                    </Svg>
                </TouchableOpacity>
            </View>

            <View style={styles.grid}>
                {stats.map((cat, idx) => {
                    const style = CategoryCardStyles[cat.id];
                    const isSelected = selectedCategoryId === cat.id;
                    const folderColors = isDarkMode ? style.darkBg : style.bg;
                    const flapColors = isDarkMode ? style.darkFlap : style.flap;

                    return (
                        <TouchableOpacity
                            key={cat.id}
                            activeOpacity={0.9}
                            onPress={() => setSelectedCategoryId(cat.id === selectedCategoryId ? null : cat.id)}
                            style={[styles.cardContainer, isSelected && styles.cardSelected]}
                        >
                            <View style={styles.folderWrapper}>
                                {/* Folder Tab (Back) */}
                                <LinearGradient
                                    colors={folderColors}
                                    style={styles.folderTab}
                                />

                                {/* Folder Body (Back) */}
                                <LinearGradient
                                    colors={folderColors}
                                    style={styles.folderBodyBack}
                                />

                                {/* Papers Inside */}
                                <View style={styles.papersContainer}>
                                    <View style={[styles.paper, styles.paper1, isDarkMode && styles.paperDark]} />
                                    <View style={[styles.paper, styles.paper2, isDarkMode && styles.paperDark]} />
                                    <View style={[styles.paper, styles.paper3, isDarkMode && styles.paperDark]}>
                                        <View style={styles.paperLine} />
                                        <View style={[styles.paperLine, { width: '40%' }]} />
                                        <View style={styles.paperIcon}>
                                            {IconMap[cat.id](style.accent)}
                                        </View>
                                    </View>
                                </View>

                                {/* Front Flap */}
                                <LinearGradient
                                    colors={flapColors}
                                    style={styles.frontFlap}
                                >
                                    <View style={styles.flapLines}>
                                        <View style={[styles.flapLine, { width: 40, backgroundColor: isDarkMode ? 'rgba(255,255,255,0.2)' : style.text + '33' }]} />
                                        <View style={[styles.flapLine, { width: 56, backgroundColor: isDarkMode ? 'rgba(255,255,255,0.2)' : style.text + '33' }]} />
                                        <View style={[styles.flapLine, { width: 32, backgroundColor: isDarkMode ? 'rgba(255,255,255,0.2)' : style.text + '33' }]} />
                                    </View>
                                    <Text
                                        style={[styles.categoryName, { color: isDarkMode ? '#FFFFFF' : style.text }]}
                                        numberOfLines={1}
                                    >
                                        {cat.name}
                                    </Text>
                                </LinearGradient>

                                {isSelected && (
                                    <View style={[styles.selectionBorder, { borderColor: isDarkMode ? 'white' : 'black' }]} />
                                )}
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>

            {selectedCategory && (
                <View style={styles.taskView}>
                    <View style={styles.taskViewHeader}>
                        <Text style={[styles.taskViewTitle, isDarkMode && styles.taskViewTitleDark]}>
                            {selectedCategory.name} Vault
                        </Text>
                        <View style={[styles.itemCountTag, isDarkMode && styles.itemCountTagDark]}>
                            <Text style={styles.itemCountText}>{filteredTasks.length} ITEMS</Text>
                        </View>
                    </View>

                    <View style={styles.taskList}>
                        {filteredTasks.length > 0 ? (
                            filteredTasks.map((task, idx) => (
                                <TouchableOpacity
                                    key={task.id}
                                    onPress={() => onSelectTask(task)}
                                    activeOpacity={0.9}
                                    style={[
                                        styles.taskItem,
                                        isDarkMode && styles.taskItemDark,
                                        task.isCompleted && styles.taskCompleted
                                    ]}
                                >
                                    <TouchableOpacity
                                        onPress={() => onToggleTask(task.id)}
                                        style={[
                                            styles.taskCheckbox,
                                            task.isCompleted ? styles.checkboxChecked : { backgroundColor: CategoryCardStyles[selectedCategory.id].accent }
                                        ]}
                                    >
                                        {task.isCompleted ? (
                                            <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                                <Polyline points="20 6 9 17 4 12" />
                                            </Svg>
                                        ) : (
                                            IconMap[selectedCategory.id]("white")
                                        )}
                                    </TouchableOpacity>
                                    <View style={styles.taskInfo}>
                                        <Text style={[
                                            styles.taskTitle,
                                            isDarkMode && styles.taskTitleDark,
                                            task.isCompleted && styles.taskTitleCompleted
                                        ]}>
                                            {task.title}
                                        </Text>
                                        <Text style={styles.taskTime}>{task.timeRange || task.dueDate}</Text>
                                    </View>
                                </TouchableOpacity>
                            ))
                        ) : (
                            <View style={[styles.emptyVault, isDarkMode && styles.emptyVaultDark]}>
                                <Text style={styles.emptyText}>Vault is empty</Text>
                                <TouchableOpacity onPress={onOpenAddModal}>
                                    <Text style={styles.emptyButtonText}>Store a Task</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
            )}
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
        marginBottom: 40,
    },
    headerButton: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    headerButtonDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    headerTitleContainer: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '900',
        letterSpacing: 6,
        color: '#6366F1',
    },
    headerSubtitle: {
        fontSize: 11,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        color: '#9CA3AF',
        marginTop: 4,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 20,
        marginBottom: 40,
    },
    cardContainer: {
        width: (width - 68) / 2,
        aspectRatio: 1 / 1.25,
    },
    cardSelected: {
        transform: [{ scale: 1.05 }],
    },
    folderWrapper: {
        flex: 1,
        position: 'relative',
    },
    folderTab: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '40%',
        height: '15%',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        zIndex: 1,
    },
    folderBodyBack: {
        position: 'absolute',
        top: '10%',
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: 20,
        borderTopLeftRadius: 0,
        zIndex: 0,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
        elevation: 5,
    },
    papersContainer: {
        position: 'absolute',
        top: '15%',
        left: 12,
        right: 12,
        height: '45%',
        zIndex: 2,
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    paper: {
        position: 'absolute',
        bottom: 0,
        width: '85%',
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    paperDark: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderColor: 'rgba(255,255,255,0.05)',
    },
    paper1: {
        transform: [{ rotate: '-3deg' }],
    },
    paper2: {
        transform: [{ rotate: '2deg' }],
    },
    paper3: {
        width: '90%',
        padding: 10,
        zIndex: 10,
    },
    paperLine: {
        height: 4,
        backgroundColor: 'rgba(0,0,0,0.03)',
        borderRadius: 2,
        marginBottom: 5,
        width: '75%',
    },
    paperIcon: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        opacity: 0.3,
    },
    frontFlap: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '70%',
        padding: 20,
        borderRadius: 20,
        zIndex: 5,
        borderTopWidth: 1,
        borderColor: 'rgba(255,255,255,0.4)',
        justifyContent: 'flex-end',
        shadowColor: '#000',
        shadowOffset: { width: -2, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    flapLines: {
        flex: 1,
        justifyContent: 'center',
        gap: 3,
        opacity: 0.6,
    },
    flapLine: {
        height: 1.5,
        borderRadius: 1,
    },
    categoryName: {
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    selectionBorder: {
        position: 'absolute',
        top: -6,
        left: -6,
        right: -6,
        bottom: -6,
        borderWidth: 2,
        borderRadius: 28,
        opacity: 0.2,
        zIndex: 10,
    },
    taskView: {
        marginTop: 20,
    },
    taskViewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 8,
        marginBottom: 24,
    },
    taskViewTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1a1a1a',
    },
    taskViewTitleDark: {
        color: 'white',
    },
    itemCountTag: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    itemCountTagDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    itemCountText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#9CA3AF',
    },
    taskList: {
        gap: 16,
    },
    taskItem: {
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderRadius: 32,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 25,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.01)',
    },
    taskItemDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.05)',
    },
    taskCompleted: {
        opacity: 0.6,
    },
    taskCheckbox: {
        width: 44,
        height: 44,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: '#000000',
    },
    taskInfo: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 16,
        fontWeight: '900',
        color: '#1a1a1a',
    },
    taskTitleDark: {
        color: 'white',
    },
    taskTitleCompleted: {
        textDecorationLine: 'line-through',
    },
    taskTime: {
        fontSize: 10,
        fontWeight: '900',
        color: '#9CA3AF',
        textTransform: 'uppercase',
        marginTop: 2,
    },
    emptyVault: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 48,
        borderRadius: 48,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: 'rgba(0,0,0,0.1)',
        backgroundColor: 'rgba(255,255,255,0.4)',
    },
    emptyVaultDark: {
        borderColor: 'rgba(255,255,255,0.1)',
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    emptyText: {
        fontSize: 14,
        fontWeight: '900',
        color: '#9CA3AF',
    },
    emptyButtonText: {
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        color: '#1a1a1a',
        textDecorationLine: 'underline',
        marginTop: 16,
    }
});

export default CategoriesView;
