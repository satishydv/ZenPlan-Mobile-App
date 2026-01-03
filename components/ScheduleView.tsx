import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo, useState } from 'react';
import {
    Dimensions,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Svg, { Circle, Defs, Line, Path, Rect, Stop, LinearGradient as SvgLinearGradient, Text as SvgText } from 'react-native-svg';
import { Task } from '../types';

const { width } = Dimensions.get('window');

interface ScheduleViewProps {
    tasks: Task[];
    onOpenAddModal: (date?: string) => void;
    onSelectTask: (task: Task) => void;
    isDarkMode: boolean;
}

const ScheduleView: React.FC<ScheduleViewProps> = ({
    tasks,
    onOpenAddModal,
    onSelectTask,
    isDarkMode
}) => {
    const [viewMode, setViewMode] = useState<'timeline' | 'calendar'>('timeline');
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isDatePickerModalOpen, setIsDatePickerModalOpen] = useState(false);
    const [selectedDateToAssign, setSelectedDateToAssign] = useState<number>(new Date().getDate());

    const dates: { day: string, num: number, active: boolean, colors: [string, string], textColor: string }[] = [
        { day: 'T', num: 1, active: true, colors: ['#E0F2FE', '#BAE6FD'], textColor: '#2563EB' },
        { day: 'F', num: 2, active: false, colors: ['#F5E6FF', '#EBDDFF'], textColor: '#9333EA' },
        { day: 'S', num: 3, active: false, colors: ['#E6FFFA', '#B3FDE4'], textColor: '#0D9488' },
        { day: 'S', num: 4, active: false, colors: ['#FFF1F2', '#FFE4E6'], textColor: '#E11D48' },
        { day: 'M', num: 5, active: false, colors: ['#FEF3C7', '#FDE68A'], textColor: '#D97706' },
        { day: 'T', num: 6, active: false, colors: ['#FCE7F3', '#FBCFE8'], textColor: '#DB2777' },
    ];

    const pastelGradients: { colors: [string, string], darkColors: [string, string], border: string }[] = [
        { colors: ['#E0F2FE', '#BAE6FD'], darkColors: ['#0f172a', '#1e293b'], border: '#BAE6FD' },
        { colors: ['#F5E6FF', '#EBDDFF'], darkColors: ['#1e1b4b', '#312e81'], border: '#EBDDFF' },
        { colors: ['#E6FFFA', '#B3FDE4'], darkColors: ['#064e3b', '#065f46'], border: '#B3FDE4' },
        { colors: ['#FFF1F2', '#FFE4E6'], darkColors: ['#4c0519', '#831843'], border: '#FFE4E6' },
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
    const yearNum = currentDate.getFullYear();

    const handleAssignTask = () => {
        const dateStr = `${monthName} ${selectedDateToAssign}, ${yearNum}`;
        setIsDatePickerModalOpen(false);
        onOpenAddModal(dateStr);
    };

    const changeMonth = (offset: number) => {
        const newDate = new Date(currentDate);
        newDate.setMonth(currentDate.getMonth() + offset);
        setCurrentDate(newDate);
        const newDaysInMonth = new Date(newDate.getFullYear(), newDate.getMonth() + 1, 0).getDate();
        if (selectedDateToAssign > newDaysInMonth) {
            setSelectedDateToAssign(newDaysInMonth);
        }
    };

    return (
        <View style={[styles.outerContainer, isDarkMode && styles.containerDark]}>
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <TouchableOpacity style={[styles.headerButton, isDarkMode && styles.headerButtonDark]}>
                        <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "white" : "black"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <Path d="m15 18-6-6 6-6" />
                        </Svg>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>SCHEDULE</Text>
                    <TouchableOpacity
                        onPress={() => setIsDatePickerModalOpen(true)}
                        style={[styles.headerButton, isDarkMode && styles.headerButtonDark]}
                    >
                        <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "white" : "black"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <Rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                            <Line x1="16" x2="16" y1="2" y2="6" /><Line x1="8" x2="8" y1="2" y2="6" />
                            <Line x1="3" x2="21" y1="10" y2="10" />
                            <Path d="M8 14h.01" /><Path d="M12 14h.01" /><Path d="M16 14h.01" />
                            <Path d="M8 18h.01" /><Path d="M12 18h.01" /><Path d="M16 18h.01" />
                        </Svg>
                    </TouchableOpacity>
                </View>

                <View style={styles.viewToggleContainer}>
                    <View style={styles.titleContainer}>
                        <Svg height="60" width={width - 48}>
                            <Defs>
                                <SvgLinearGradient id="scheduleTitleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <Stop offset="0%" stopColor="#7C3AED" />
                                    <Stop offset="50%" stopColor="#3B82F6" />
                                    <Stop offset="100%" stopColor="#10B981" />
                                </SvgLinearGradient>
                            </Defs>
                            <SvgText
                                fill="url(#scheduleTitleGradient)"
                                fontSize="42"
                                fontWeight="900"
                                x="0"
                                y="45"
                                letterSpacing="-2"
                            >
                                {viewMode === 'timeline' ? "Today's tasks" : "Full View"}
                            </SvgText>
                        </Svg>
                    </View>

                    <View style={[styles.toggleBackground, isDarkMode && styles.toggleBackgroundDark]}>
                        <TouchableOpacity
                            onPress={() => setViewMode('timeline')}
                            style={[styles.toggleButton, viewMode === 'timeline' && (isDarkMode ? styles.toggleActiveDark : styles.toggleActive)]}
                        >
                            <Text style={[styles.toggleText, viewMode === 'timeline' ? (isDarkMode ? styles.toggleTextActiveDark : styles.toggleTextActive) : styles.toggleTextInactive]}>Timeline</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setViewMode('calendar')}
                            style={[styles.toggleButton, viewMode === 'calendar' && (isDarkMode ? styles.toggleActiveDark : styles.toggleActive)]}
                        >
                            <Text style={[styles.toggleText, viewMode === 'calendar' ? (isDarkMode ? styles.toggleTextActiveDark : styles.toggleTextActive) : styles.toggleTextInactive]}>Calendar</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {viewMode === 'timeline' ? (
                    <View>
                        <View style={styles.dateSelector}>
                            {dates.map((d, idx) => (
                                <View key={idx} style={styles.dateItem}>
                                    {d.active ? (
                                        <View style={styles.activeDateWrapper}>
                                            <Text style={[styles.dayLabel, isDarkMode && styles.dayLabelDark]}>{d.day}</Text>
                                            <LinearGradient
                                                colors={isDarkMode ? ['#FFFFFF', '#E5E7EB'] : ['#000000', '#1F2937']}
                                                style={styles.activeDateCircle}
                                            >
                                                <Text style={[styles.activeDateText, isDarkMode && styles.activeDateTextDark]}>{d.num}</Text>
                                            </LinearGradient>
                                            <View style={styles.activeIndicatorContainer}>
                                                <View style={styles.activeIndicator} />
                                            </View>
                                        </View>
                                    ) : (
                                        <View style={styles.dateWrapper}>
                                            <Text style={[styles.dayLabelInactive, isDarkMode && styles.dayLabelInactiveDark]}>{d.day}</Text>
                                            <TouchableOpacity
                                                style={styles.dateCircleContainer}
                                                activeOpacity={0.7}
                                            >
                                                <LinearGradient
                                                    colors={isDarkMode ? ['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.03)'] : d.colors}
                                                    style={styles.dateCircle}
                                                >
                                                    <Text style={[styles.dateText, { color: d.textColor }]}>{d.num}</Text>
                                                </LinearGradient>
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                </View>
                            ))}
                        </View>

                        <View style={styles.addBtnRow}>
                            <TouchableOpacity
                                onPress={() => onOpenAddModal()}
                                style={styles.smallAddBtn}
                            >
                                <LinearGradient
                                    colors={isDarkMode ? ['#FFFFFF', '#E5E7EB'] : ['#000000', '#1F2937']}
                                    style={styles.smallAddBtnGradient}
                                >
                                    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "black" : "white"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <Line x1="12" y1="5" x2="12" y2="19" /><Line x1="5" y1="12" x2="19" y2="12" />
                                    </Svg>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.timelineContainer}>
                            <LinearGradient
                                colors={isDarkMode ? ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.01)'] : ['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.01)']}
                                style={styles.timelineLine}
                            />

                            {tasks.map((task, idx) => {
                                const startTime = task.timeRange?.split(' - ')[0] || '9am';
                                const gradient = pastelGradients[idx % pastelGradients.length];
                                const colors = isDarkMode ? gradient.darkColors : gradient.colors;

                                return (
                                    <TouchableOpacity
                                        key={task.id}
                                        onPress={() => onSelectTask(task)}
                                        activeOpacity={0.9}
                                        style={styles.timelineItem}
                                    >
                                        <View style={styles.timeMarker}>
                                            <Text style={styles.timeLabel}>{startTime}</Text>
                                            <View style={[styles.timeDot, isDarkMode && styles.timeDotDark]} />
                                        </View>

                                        <LinearGradient
                                            colors={isDarkMode ? [
                                                idx === 0 ? 'rgba(15,23,42,0.6)' :
                                                    idx === 1 ? 'rgba(30,27,75,0.6)' :
                                                        idx === 2 ? 'rgba(6,78,59,0.6)' :
                                                            'rgba(76,5,25,0.6)',
                                                idx === 0 ? 'rgba(30,41,59,0.4)' :
                                                    idx === 1 ? 'rgba(49,46,129,0.4)' :
                                                        idx === 2 ? 'rgba(6,95,70,0.4)' :
                                                            'rgba(131,24,67,0.4)'
                                            ] : colors}
                                            style={[
                                                styles.taskCard,
                                                {
                                                    borderColor: isDarkMode ?
                                                        (idx === 0 ? 'rgba(59,130,246,0.2)' :
                                                            idx === 1 ? 'rgba(139,92,246,0.2)' :
                                                                idx === 2 ? 'rgba(20,184,166,0.2)' :
                                                                    'rgba(244,63,94,0.2)') : gradient.border
                                                }
                                            ]}
                                        >
                                            <View style={styles.taskCardContent}>
                                                <Text style={[
                                                    styles.taskCardTitle,
                                                    isDarkMode && styles.taskCardTitleDark,
                                                    task.isCompleted && styles.taskCardTitleCompleted
                                                ]}>
                                                    {task.title}
                                                </Text>
                                                <View style={styles.taskCardFooter}>
                                                    <View style={[styles.footerDot, task.isCompleted ? styles.footerDotCompleted : styles.footerDotActive]} />
                                                    <Text style={[styles.footerTime, isDarkMode && styles.footerTimeDark, task.isCompleted && styles.footerTimeCompleted]}>
                                                        {task.timeRange || '09:00 - 10:30'}
                                                    </Text>
                                                </View>
                                            </View>
                                            <TouchableOpacity style={styles.moreIcon}>
                                                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.3)"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <Circle cx="12" cy="12" r="1" /><Circle cx="12" cy="5" r="1" /><Circle cx="12" cy="19" r="1" />
                                                </Svg>
                                            </TouchableOpacity>
                                        </LinearGradient>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>
                ) : (
                    <View style={styles.calendarContainer}>
                        <View style={[styles.calendarCard, isDarkMode && styles.calendarCardDark]}>
                            <View style={styles.calendarHeader}>
                                <Text style={[styles.calendarTitle, isDarkMode && styles.calendarTitleDark]}>
                                    {monthName} <Text style={styles.yearText}>{yearNum}</Text>
                                </Text>
                                <View style={styles.monthNav}>
                                    <TouchableOpacity onPress={() => changeMonth(-1)} style={[styles.monthNavBtn, isDarkMode && styles.monthNavBtnDark]}>
                                        <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="3"><Path d="m15 18-6-6 6-6" /></Svg>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => changeMonth(1)} style={[styles.monthNavBtn, isDarkMode && styles.monthNavBtnDark]}>
                                        <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="3"><Path d="m9 18 6-6-6-6" /></Svg>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.weekLabels}>
                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                                    <Text key={day} style={styles.weekLabel}>{day}</Text>
                                ))}
                            </View>

                            <View style={styles.calendarGrid}>
                                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                                    <View key={`empty-${i}`} style={styles.calendarDayPlaceholder} />
                                ))}
                                {Array.from({ length: daysInMonth }).map((_, i) => {
                                    const day = i + 1;
                                    const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth() && currentDate.getFullYear() === new Date().getFullYear();
                                    const hasTasks = tasks.some(t => t.dueDate.toLowerCase().includes(day.toString()) && t.dueDate.toLowerCase().includes(monthName.toLowerCase()));

                                    return (
                                        <View key={day} style={styles.calendarDayContainer}>
                                            {isToday ? (
                                                <LinearGradient
                                                    colors={isDarkMode ? ['#FFFFFF', '#E5E7EB'] : ['#000000', '#1F2937']}
                                                    style={styles.todayGradient}
                                                >
                                                    <Text style={[styles.calendarDayText, isDarkMode ? styles.todayTextDark : styles.todayText]}>
                                                        {day}
                                                    </Text>
                                                </LinearGradient>
                                            ) : (
                                                <View style={[styles.calendarDay, isDarkMode && styles.calendarDayDark]}>
                                                    <Text style={[styles.calendarDayText, isDarkMode ? styles.calendarDayTextDark : styles.calendarDayTextLight]}>
                                                        {day}
                                                    </Text>
                                                </View>
                                            )}
                                            {hasTasks && (
                                                <View style={styles.taskIndicators}>
                                                    <View style={[styles.indicator, { backgroundColor: '#3B82F6' }]} />
                                                    <View style={[styles.indicator, { backgroundColor: '#8B5CF6' }]} />
                                                </View>
                                            )}
                                        </View>
                                    );
                                })}
                            </View>
                        </View>
                    </View>
                )}
            </ScrollView>

            <Modal
                visible={isDatePickerModalOpen}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setIsDatePickerModalOpen(false)}
            >
                <View style={[styles.modalOverlay, { backgroundColor: isDarkMode ? 'rgba(0,0,0,0.8)' : 'rgba(0,0,0,0.4)' }]}>
                    <View style={[styles.modalContent, isDarkMode && styles.modalContentDark]}>
                        <View style={styles.modalHeader}>
                            <View>
                                <Text style={[styles.modalTitle, isDarkMode && styles.modalTitleDark]}>Assign Task</Text>
                                <Text style={styles.modalSubtitle}>Choose a target date</Text>
                            </View>
                            <TouchableOpacity
                                onPress={() => setIsDatePickerModalOpen(false)}
                                style={[styles.closeBtn, isDarkMode && styles.closeBtnDark]}
                            >
                                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="3"><Line x1="18" y1="6" x2="6" y2="18" /><Line x1="6" y1="6" x2="18" y2="18" /></Svg>
                            </TouchableOpacity>
                        </View>

                        <View style={[styles.modalDatePicker, isDarkMode && styles.modalDatePickerDark]}>
                            <View style={styles.modalMonthNav}>
                                <Text style={[styles.modalMonthText, isDarkMode && styles.modalMonthTextDark]}>{monthName} {yearNum}</Text>
                                <View style={styles.modalMonthBtns}>
                                    <TouchableOpacity onPress={() => changeMonth(-1)} style={[styles.smallMonthBtn, isDarkMode && styles.smallMonthBtnDark]}>
                                        <Svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="3"><Path d="m15 18-6-6 6-6" /></Svg>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => changeMonth(1)} style={[styles.smallMonthBtn, isDarkMode && styles.smallMonthBtnDark]}>
                                        <Svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="3"><Path d="m9 18 6-6-6-6" /></Svg>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.modalWeekLabels}>
                                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                                    <Text key={i} style={styles.modalWeekLabel}>{d}</Text>
                                ))}
                            </View>

                            <View style={styles.modalGrid}>
                                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                                    <View key={`modal-empty-${i}`} style={styles.modalDayPlaceholder} />
                                ))}
                                {Array.from({ length: daysInMonth }).map((_, i) => {
                                    const day = i + 1;
                                    const isSelected = selectedDateToAssign === day;
                                    return (
                                        <TouchableOpacity
                                            key={day}
                                            onPress={() => setSelectedDateToAssign(day)}
                                            style={styles.modalDayContainer}
                                        >
                                            {isSelected ? (
                                                <LinearGradient
                                                    colors={isDarkMode ? ['#FFFFFF', '#E5E7EB'] : ['#000000', '#1F2937']}
                                                    style={styles.modalDayActive}
                                                >
                                                    <Text style={[styles.modalDayText, isDarkMode ? styles.modalDayTextSelectedDark : styles.modalDayTextSelected]}>
                                                        {day}
                                                    </Text>
                                                </LinearGradient>
                                            ) : (
                                                <View style={styles.modalDay}>
                                                    <Text style={[styles.modalDayText, isDarkMode ? styles.modalDayTextDark : styles.modalDayTextLight]}>
                                                        {day}
                                                    </Text>
                                                </View>
                                            )}
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={handleAssignTask}
                            activeOpacity={0.8}
                            style={styles.assignBtnContainer}
                        >
                            <LinearGradient
                                colors={['#2563EB', '#4F46E5']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.assignBtn}
                            >
                                <Text style={styles.assignBtnText}>Assign to {monthName.substring(0, 3)} {selectedDateToAssign}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    container: {
        flex: 1,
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
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerButtonDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '900',
        letterSpacing: 6,
        color: '#8E9092',
    },
    viewToggleContainer: {
        marginBottom: 32,
    },
    titleContainer: {
        marginBottom: 16,
    },
    titleText: {
        fontSize: 42,
        fontWeight: '900',
        letterSpacing: -2,
        color: '#6366F1',
    },
    toggleBackground: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        borderRadius: 30,
        padding: 6,
        alignSelf: 'flex-start',
    },
    toggleBackgroundDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    toggleButton: {
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 24,
    },
    toggleActive: {
        backgroundColor: '#FFFFFF',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    toggleActiveDark: {
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    toggleText: {
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
    },
    toggleTextActive: {
        color: '#000000',
    },
    toggleTextActiveDark: {
        color: '#FFFFFF',
    },
    toggleTextInactive: {
        color: '#9CA3AF',
    },
    dateSelector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 40,
        paddingHorizontal: 4,
    },
    dateItem: {
        alignItems: 'center',
    },
    dayLabel: {
        fontSize: 11,
        fontWeight: '900',
        color: '#1F2937',
        marginBottom: 6,
        textAlign: 'center',
    },
    dayLabelDark: {
        color: '#FFFFFF',
    },
    dayLabelInactive: {
        fontSize: 11,
        fontWeight: '900',
        color: '#D1D5DB',
        marginBottom: 6,
        textAlign: 'center',
    },
    dayLabelInactiveDark: {
        color: '#4B5563',
    },
    dateWrapper: {
        alignItems: 'center',
    },
    activeDateWrapper: {
        alignItems: 'center',
    },
    activeDateCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
    },
    activeDateText: {
        fontSize: 17,
        fontWeight: '900',
        color: '#FFFFFF',
    },
    activeDateTextDark: {
        color: '#000000',
    },
    dateCircleContainer: {
        borderRadius: 24,
        overflow: 'hidden',
    },
    dateCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dateText: {
        fontSize: 17,
        fontWeight: '700',
    },
    addBtnRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginBottom: 16,
    },
    smallAddBtn: {
        width: 52,
        height: 52,
        borderRadius: 18,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
    },
    smallAddBtnGradient: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    timelineContainer: {
        paddingLeft: 64,
        position: 'relative',
    },
    timelineLine: {
        position: 'absolute',
        left: 20,
        top: 20,
        bottom: 0,
        width: 3,
        borderRadius: 2,
    },
    timelineItem: {
        marginBottom: 36,
    },
    timeMarker: {
        position: 'absolute',
        left: -64,
        top: 28,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    timeLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#9CA3AF',
        textTransform: 'uppercase',
        width: 44,
        textAlign: 'right',
    },
    timeDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#FFFFFF',
        borderWidth: 3,
        borderColor: '#CBD5E1',
    },
    timeDotDark: {
        backgroundColor: '#0a0a0a',
        borderColor: '#334155',
    },
    activeIndicatorContainer: {
        position: 'absolute',
        bottom: -15,
        width: '100%',
        alignItems: 'center',
    },
    activeIndicator: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#6366F1',
    },
    taskCard: {
        borderRadius: 36,
        padding: 24,
        borderWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
    },
    taskCardContent: {
        flex: 1,
    },
    taskCardTitle: {
        fontSize: 19,
        fontWeight: '900',
        color: '#111827',
        marginBottom: 6,
        letterSpacing: -0.5,
    },
    taskCardTitleDark: {
        color: '#FFFFFF',
    },
    taskCardTitleCompleted: {
        textDecorationLine: 'line-through',
        opacity: 0.3,
    },
    taskCardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    footerDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    footerDotActive: {
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    footerDotCompleted: {
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    footerTime: {
        fontSize: 12,
        fontWeight: '700',
        fontStyle: 'italic',
        color: 'rgba(0,0,0,0.4)',
    },
    footerTimeDark: {
        color: 'rgba(255,255,255,0.4)',
    },
    footerTimeCompleted: {
        color: 'rgba(0,0,0,0.2)',
    },
    moreIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    calendarContainer: {
        paddingBottom: 20,
    },
    calendarCard: {
        backgroundColor: '#F9FAFB',
        borderRadius: 40,
        padding: 32,
        borderWidth: 1,
        borderColor: '#F3F4F6',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 10,
    },
    calendarCardDark: {
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderColor: 'rgba(255,255,255,0.05)',
    },
    calendarHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    calendarTitle: {
        fontSize: 22,
        fontWeight: '900',
        textTransform: 'uppercase',
        color: '#111827',
        letterSpacing: -0.5,
    },
    calendarTitleDark: {
        color: '#FFFFFF',
    },
    yearText: {
        color: '#D1D5DB',
    },
    monthNav: {
        flexDirection: 'row',
        gap: 8,
    },
    monthNavBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    monthNavBtnDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    weekLabels: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    weekLabel: {
        flex: 1,
        textAlign: 'center',
        fontSize: 10,
        fontWeight: '900',
        color: '#CBD5E1',
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    calendarDayContainer: {
        width: '14.28%',
        aspectRatio: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    calendarDayPlaceholder: {
        width: '14.28%',
        aspectRatio: 1,
    },
    todayGradient: {
        width: 42,
        height: 42,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
    },
    todayText: {
        color: '#FFFFFF',
    },
    todayTextDark: {
        color: '#000000',
    },
    calendarDay: {
        width: 42,
        height: 42,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    calendarDayDark: {},
    calendarDayText: {
        fontSize: 15,
        fontWeight: '900',
    },
    calendarDayTextLight: {
        color: '#475569',
    },
    calendarDayTextDark: {
        color: '#94A3B8',
    },
    taskIndicators: {
        position: 'absolute',
        bottom: -2,
        flexDirection: 'row',
        gap: 2,
    },
    indicator: {
        width: 4,
        height: 4,
        borderRadius: 2,
    },
    modalOverlay: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    modalContent: {
        width: '100%',
        maxWidth: 380,
        backgroundColor: '#FFFFFF',
        borderRadius: 48,
        padding: 32,
        elevation: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.3,
        shadowRadius: 40,
    },
    modalContentDark: {
        backgroundColor: '#0F0F0F',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#111827',
    },
    modalTitleDark: {
        color: '#FFFFFF',
    },
    modalSubtitle: {
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
        color: '#94A3B8',
        marginTop: 4,
    },
    closeBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeBtnDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    modalDatePicker: {
        backgroundColor: '#F8FAFC',
        borderRadius: 36,
        padding: 24,
        marginBottom: 32,
    },
    modalDatePickerDark: {
        backgroundColor: 'rgba(255,255,255,0.03)',
    },
    modalMonthNav: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalMonthText: {
        fontSize: 14,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 1,
        color: '#1E293B',
    },
    modalMonthTextDark: {
        color: '#F1F5F9',
    },
    modalMonthBtns: {
        flexDirection: 'row',
        gap: 8,
    },
    smallMonthBtn: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    smallMonthBtnDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    modalWeekLabels: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    modalWeekLabel: {
        flex: 1,
        textAlign: 'center',
        fontSize: 10,
        fontWeight: '900',
        color: '#CBD5E1',
    },
    modalGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    modalDayContainer: {
        width: '14.28%',
        aspectRatio: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    modalDayPlaceholder: {
        width: '14.28%',
        aspectRatio: 1,
    },
    modalDay: {
        width: 34,
        height: 34,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalDayActive: {
        width: 34,
        height: 34,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    modalDayText: {
        fontSize: 13,
        fontWeight: '900',
    },
    modalDayTextLight: {
        color: '#475569',
    },
    modalDayTextDark: {
        color: '#94A3B8',
    },
    modalDayTextSelected: {
        color: '#FFFFFF',
    },
    modalDayTextSelectedDark: {
        color: '#000000',
    },
    assignBtnContainer: {
        borderRadius: 24,
        overflow: 'hidden',
        elevation: 12,
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    assignBtn: {
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    assignBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
    }
});

export default ScheduleView;
