import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useMemo, useState } from 'react';
import {
    Dimensions,
    Image as RNImage,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Svg, { Circle, Defs, Path, Polyline, Stop, LinearGradient as SvgLinearGradient, Text as SvgText } from 'react-native-svg';
import { CATEGORIES } from '../constants';
import { Task } from '../types';

const { width } = Dimensions.get('window');

interface StatsViewProps {
    tasks: Task[];
    userAvatar: string;
    isDarkMode: boolean;
}

const StatsView: React.FC<StatsViewProps> = ({ tasks, userAvatar, isDarkMode }) => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.isCompleted).length;
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

        const priorityCounts = {
            High: tasks.filter(t => t.priority === 'High').length,
            Medium: tasks.filter(t => t.priority === 'Medium').length,
            Low: tasks.filter(t => t.priority === 'Low').length,
        };

        const timeBlocks = {
            Morning: tasks.filter(t => {
                const hourStr = t.timeRange?.split(':')[0] || '0';
                const hour = parseInt(hourStr);
                return hour >= 5 && hour < 12;
            }).length,
            Afternoon: tasks.filter(t => {
                const hourStr = t.timeRange?.split(':')[0] || '0';
                const hour = parseInt(hourStr);
                const isPM = t.timeRange?.toLowerCase().includes('pm');
                const adjustedHour = isPM && hour !== 12 ? hour + 12 : hour;
                return adjustedHour >= 12 && adjustedHour < 18;
            }).length,
            Evening: tasks.filter(t => {
                const hourStr = t.timeRange?.split(':')[0] || '0';
                const hour = parseInt(hourStr);
                const isPM = t.timeRange?.toLowerCase().includes('pm');
                const adjustedHour = isPM && hour !== 12 ? hour + 12 : hour;
                return adjustedHour >= 18 || adjustedHour < 5;
            }).length,
        };

        const categoryData = CATEGORIES.map(cat => {
            const count = tasks.filter(t => t.category.toLowerCase() === cat.name.toLowerCase()).length;
            return { name: cat.name, count, color: cat.color };
        }).filter(c => c.count > 0).sort((a, b) => b.count - a.count);

        return { total, completed, percentage, priorityCounts, timeBlocks, categoryData };
    }, [tasks]);

    const PriorityDonut = () => {
        const total = stats.priorityCounts.High + stats.priorityCounts.Medium + stats.priorityCounts.Low || 1;
        const highP = (stats.priorityCounts.High / total) * 100;
        const medP = (stats.priorityCounts.Medium / total) * 100;
        const lowP = (stats.priorityCounts.Low / total) * 100;

        const radius = 15.915;
        const circumference = 2 * Math.PI * radius;

        return (
            <View style={styles.donutRow}>
                <View style={styles.donutContainer}>
                    <Svg viewBox="0 0 36 36" style={styles.donutSvg}>
                        <Circle cx="18" cy="18" r={radius} fill="none" stroke={isDarkMode ? "rgba(255,255,255,0.05)" : "#F1F5F9"} strokeWidth="4" />

                        {/* Low Priority Segment */}
                        <Circle
                            cx="18" cy="18" r={radius} fill="none" stroke="url(#blue-grad-donut)" strokeWidth="4.5"
                            strokeDasharray={`${(lowP * circumference) / 100} ${circumference}`}
                            strokeDashoffset="0"
                            strokeLinecap="round"
                            rotation="-90"
                            origin="18, 18"
                        />
                        {/* Medium Priority Segment */}
                        <Circle
                            cx="18" cy="18" r={radius} fill="none" stroke="url(#orange-grad-donut)" strokeWidth="4.5"
                            strokeDasharray={`${(medP * circumference) / 100} ${circumference}`}
                            strokeDashoffset={-((lowP * circumference) / 100)}
                            strokeLinecap="round"
                            rotation="-90"
                            origin="18, 18"
                        />
                        {/* High Priority Segment */}
                        <Circle
                            cx="18" cy="18" r={radius} fill="none" stroke="url(#red-grad-donut)" strokeWidth="4.5"
                            strokeDasharray={`${(highP * circumference) / 100} ${circumference}`}
                            strokeDashoffset={-(((lowP + medP) * circumference) / 100)}
                            strokeLinecap="round"
                            rotation="-90"
                            origin="18, 18"
                        />

                        <Defs>
                            <SvgLinearGradient id="red-grad-donut" x1="0%" y1="0%" x2="100%" y2="100%">
                                <Stop offset="0%" stopColor="#EF4444" /><Stop offset="100%" stopColor="#B91C1C" />
                            </SvgLinearGradient>
                            <SvgLinearGradient id="orange-grad-donut" x1="0%" y1="0%" x2="100%" y2="100%">
                                <Stop offset="0%" stopColor="#F59E0B" /><Stop offset="100%" stopColor="#D97706" />
                            </SvgLinearGradient>
                            <SvgLinearGradient id="blue-grad-donut" x1="0%" y1="0%" x2="100%" y2="100%">
                                <Stop offset="0%" stopColor="#3B82F6" /><Stop offset="100%" stopColor="#1D4ED8" />
                            </SvgLinearGradient>
                        </Defs>
                    </Svg>
                    <View style={styles.donutCenter}>
                        <Text style={[styles.donutTotalText, isDarkMode && styles.donutTotalTextDark]}>{stats.total}</Text>
                        <Text style={styles.donutLabelText}>Focus</Text>
                    </View>
                </View>
                <View style={styles.donutLegend}>
                    {[
                        { label: 'High', value: stats.priorityCounts.High, color: '#EF4444' },
                        { label: 'Medium', value: stats.priorityCounts.Medium, color: '#F59E0B' },
                        { label: 'Low', value: stats.priorityCounts.Low, color: '#3B82F6' }
                    ].map((item, idx) => (
                        <View key={idx} style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                            <View>
                                <Text style={styles.legendLabel}>{item.label}</Text>
                                <Text style={[styles.legendValue, isDarkMode && styles.legendValueDark]}>{item.value} Tasks</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </View>
        );
    };

    return (
        <ScrollView
            style={[styles.container, isDarkMode && styles.containerDark]}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <View>
                    <Svg height="55" width={width - 120}>
                        <Defs>
                            <SvgLinearGradient id="insightsTitleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <Stop offset="0%" stopColor="#7C3AED" />
                                <Stop offset="50%" stopColor="#3B82F6" />
                                <Stop offset="100%" stopColor="#10B981" />
                            </SvgLinearGradient>
                        </Defs>
                        <SvgText
                            fill="url(#insightsTitleGradient)"
                            fontSize="38"
                            fontWeight="900"
                            x="0"
                            y="40"
                            letterSpacing="-1.5"
                        >
                            Insights
                        </SvgText>
                    </Svg>
                    <Text style={styles.subtitleText}>Analytics Dashboard</Text>
                </View>
                <TouchableOpacity style={[styles.avatarContainer, isDarkMode && styles.avatarContainerDark]}>
                    <RNImage source={{ uri: userAvatar }} style={styles.avatar} />
                </TouchableOpacity>
            </View>

            {/* Completion Hero */}
            <View style={[styles.heroCard, isDarkMode && styles.heroCardDark]}>
                <LinearGradient
                    colors={isDarkMode ? ['#111827', '#0a0a0a'] : ['#1F2937', '#111827']}
                    style={StyleSheet.absoluteFill}
                />


                <View style={styles.heroContent}>
                    <View style={styles.heroHeader}>
                        <View>
                            <Text style={styles.heroLabel}>Overall Mastery</Text>
                            <Text style={styles.heroPercentage}>
                                {stats.percentage}<Text style={styles.heroPercentageSign}>%</Text>
                            </Text>
                        </View>
                        <View style={styles.heroIconContainer}>
                            <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                                <Polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                            </Svg>
                        </View>
                    </View>
                    <View style={styles.progressBar}>
                        <LinearGradient
                            colors={['#3B82F6', '#8B5CF6']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={[styles.progressFill, { width: `${stats.percentage}%` }]}
                        />
                    </View>
                    <View style={styles.heroFooter}>
                        <Text style={styles.heroFooterText}>{stats.completed} Done</Text>
                        <Text style={styles.heroFooterText}>{stats.total - stats.completed} Left</Text>
                    </View>
                </View>
            </View>

            {/* Priority Pulse */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>Priority Pulse</Text>
                <View style={[styles.chartCard, isDarkMode && styles.chartCardDark]}>
                    <PriorityDonut />
                </View>
            </View>

            {/* Peak Performance */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>Peak Performance</Text>
                <View style={[styles.chartCard, isDarkMode && styles.chartCardDark]}>
                    {Object.entries(stats.timeBlocks).map(([block, count], idx) => {
                        const max = Math.max(...Object.values(stats.timeBlocks)) || 1;
                        const barWidth = (count / max) * 100;
                        const barColors: [string, string][] = [['#FBBF24', '#F97316'], ['#60A5FA', '#6366F1'], ['#A78BFA', '#D946EF']];
                        const currentColor = barColors[idx % barColors.length];

                        return (
                            <View key={block} style={styles.barItem}>
                                <View style={styles.barHeader}>
                                    <Text style={[styles.barLabel, isDarkMode && styles.barLabelDark]}>{block}</Text>
                                    <Text style={styles.barCount}>{count} tasks</Text>
                                </View>
                                <View style={[styles.barTrack, isDarkMode && styles.barTrackDark]}>
                                    <LinearGradient
                                        colors={currentColor}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={[styles.barFill, { width: `${barWidth}%` }]}
                                    />
                                </View>
                            </View>
                        );
                    })}
                </View>
            </View>

            {/* Motivation Card */}
            <TouchableOpacity activeOpacity={0.9} style={styles.motivationCardContainer}>
                <LinearGradient
                    colors={['#6366F1', '#4F46E5']}
                    style={styles.motivationCard}
                >
                    <View style={styles.motivationHeader}>
                        <View style={styles.motivationIcon}>
                            <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                                <Path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                            </Svg>
                        </View>
                        <Text style={styles.motivationTitle}>AI Insight</Text>
                    </View>
                    <Text style={styles.motivationText}>
                        Your productivity peaks in the {Object.entries(stats.timeBlocks).sort((a, b) => b[1] - a[1])[0][0]}. Consider scheduling your High Priority tasks during this window for maximum efficiency.
                    </Text>
                </LinearGradient>
            </TouchableOpacity>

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
        marginBottom: 32,
    },
    titleText: {
        fontSize: 38,
        fontWeight: '900',
        letterSpacing: -1.5,
        color: '#6366F1',
    },
    subtitleText: {
        fontSize: 11,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 2,
        color: '#9CA3AF',
        marginTop: 4,
    },
    avatarContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#F9FAFB',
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
    heroCard: {
        borderRadius: 44,
        marginBottom: 40,
        overflow: 'hidden',
        elevation: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.2,
        shadowRadius: 25,
    },
    heroCardDark: {
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },

    heroContent: {
        padding: 32,
        zIndex: 10,
    },
    heroHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 40,
    },
    heroLabel: {
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 3,
        color: 'rgba(255,255,255,0.4)',
        marginBottom: 8,
    },
    heroPercentage: {
        fontSize: 52,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: -1,
    },
    heroPercentageSign: {
        color: '#3B82F6',
    },
    heroIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.08)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    progressBar: {
        width: '100%',
        height: 12,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 6,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 6,
    },
    heroFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
    },
    heroFooterText: {
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        color: 'rgba(255,255,255,0.3)',
    },
    section: {
        marginBottom: 40,
    },
    sectionLabel: {
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 3,
        color: '#9CA3AF',
        marginBottom: 20,
        paddingHorizontal: 8,
    },
    chartCard: {
        backgroundColor: '#F8FAFC',
        borderRadius: 40,
        padding: 28,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
    },
    chartCardDark: {
        backgroundColor: 'rgba(255,255,255,0.04)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    donutRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 32,
    },
    donutContainer: {
        width: 124,
        height: 124,
        position: 'relative',
    },
    donutSvg: {
        width: '100%',
        height: '100%',
    },
    donutCenter: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    donutTotalText: {
        fontSize: 26,
        fontWeight: '900',
        color: '#111827',
        letterSpacing: -0.5,
    },
    donutTotalTextDark: {
        color: '#FFFFFF',
    },
    donutLabelText: {
        fontSize: 8,
        fontWeight: '900',
        textTransform: 'uppercase',
        color: '#9CA3AF',
        letterSpacing: 1.5,
    },
    donutLegend: {
        flex: 1,
        gap: 16,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    legendLabel: {
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        color: '#9CA3AF',
        letterSpacing: 1,
        marginBottom: 2,
    },
    legendValue: {
        fontSize: 15,
        fontWeight: '900',
        color: '#111827',
    },
    legendValueDark: {
        color: '#FFFFFF',
    },
    barItem: {
        marginBottom: 24,
    },
    barHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        paddingHorizontal: 4,
    },
    barLabel: {
        fontSize: 12,
        fontWeight: '900',
        textTransform: 'uppercase',
        color: '#475569',
    },
    barLabelDark: {
        color: '#CBD5E1',
    },
    barCount: {
        fontSize: 12,
        fontWeight: '900',
        color: '#94A3B8',
    },
    barTrack: {
        width: '100%',
        height: 14,
        backgroundColor: '#FFFFFF',
        borderRadius: 7,
        overflow: 'hidden',
    },
    barTrackDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    barFill: {
        height: '100%',
        borderRadius: 7,
    },
    motivationCardContainer: {
        borderRadius: 40,
        overflow: 'hidden',
        elevation: 12,
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.25,
        shadowRadius: 25,
    },
    motivationCard: {
        padding: 32,
    },
    motivationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 16,
    },
    motivationIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    motivationTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#FFFFFF',
    },
    motivationText: {
        fontSize: 15,
        fontWeight: '700',
        fontStyle: 'italic',
        color: 'rgba(255,255,255,0.85)',
        lineHeight: 24,
    }
});

export default StatsView;
