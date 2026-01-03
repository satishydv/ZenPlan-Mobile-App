import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    Dimensions,
    Image as RNImage,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Svg, { Circle, Line, Path, Polyline } from 'react-native-svg';

const { width } = Dimensions.get('window');

const Toggle: React.FC<{ active: boolean; onToggle: () => void; color?: string; isDarkMode: boolean }> = ({ active, onToggle, color = '#3B82F6', isDarkMode }) => (
    <Switch
        value={active}
        onValueChange={onToggle}
        trackColor={{ false: isDarkMode ? '#1F2937' : '#E5E7EB', true: color }}
        thumbColor="#FFFFFF"
        ios_backgroundColor={isDarkMode ? '#1F2937' : '#E5E7EB'}
    />
);

interface SettingsViewProps {
    userAvatar: string;
    onUpdateAvatar: (url: string) => void;
    isDarkMode: boolean;
    onToggleDarkMode: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({
    userAvatar,
    onUpdateAvatar,
    isDarkMode,
    onToggleDarkMode
}) => {
    const [notifications, setNotifications] = useState(true);
    const [focusMode, setFocusMode] = useState(false);
    const [dailyGoal, setDailyGoal] = useState(true);

    const handleAvatarClick = () => {
        // In a real RN app, we'd use expo-image-picker here
        alert('In a real app, this would open the image picker.');
    };

    return (
        <ScrollView
            style={[styles.container, isDarkMode && styles.containerDark]}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <View>
                    <Text style={styles.titleText}>Settings</Text>
                    <Text style={styles.subtitleText}>Configure your universe</Text>
                </View>
                <TouchableOpacity
                    onPress={handleAvatarClick}
                    style={[styles.smallAvatarContainer, isDarkMode && styles.smallAvatarContainerDark]}
                >
                    <RNImage source={{ uri: userAvatar }} style={styles.smallAvatar} />
                </TouchableOpacity>
            </View>

            {/* Profile Hero */}
            <View style={[styles.profileCard, isDarkMode && styles.profileCardDark]}>
                <View style={styles.profileInfo}>
                    <TouchableOpacity onPress={handleAvatarClick} style={styles.largeAvatarWrapper}>
                        <LinearGradient
                            colors={isDarkMode ? ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)'] : ['#F5F3FF', '#EDE9FE']}
                            style={styles.largeAvatarContainer}
                        >
                            <RNImage source={{ uri: userAvatar }} style={styles.largeAvatar} />
                            <View style={styles.avatarOverlay}>
                                <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                                    <Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><Circle cx="12" cy="13" r="4" />
                                </Svg>
                            </View>
                        </LinearGradient>
                        <LinearGradient
                            colors={['#3B82F6', '#10B981']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.badge}
                        >
                            <Svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4">
                                <Polyline points="20 6 9 17 4 12" />
                            </Svg>
                        </LinearGradient>
                    </TouchableOpacity>
                    <View style={styles.profileText}>
                        <Text style={[styles.userName, isDarkMode && styles.userNameDark]}>Felix Anderson</Text>
                        <Text style={styles.membershipType}>Premium Member</Text>
                        <Text style={styles.userEmail}>felix.a@zenplan.com</Text>
                    </View>
                </View>
                <TouchableOpacity
                    onPress={handleAvatarClick}
                    activeOpacity={0.8}
                    style={styles.changeAvatarBtnContainer}
                >
                    <LinearGradient
                        colors={isDarkMode ? ['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.03)'] : ['#F9FAFB', '#F3F4F6']}
                        style={styles.changeAvatarBtn}
                    >
                        <Text style={styles.changeAvatarText}>Change Avatar</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            {/* Preferences Group */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>Preferences</Text>
                <View style={[styles.settingsGroup, isDarkMode && styles.settingsGroupDark]}>
                    {[
                        {
                            label: 'Push Notifications',
                            active: notifications,
                            onToggle: () => setNotifications(!notifications),
                            color: '#3B82F6',
                            icon: <><Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><Path d="M13.73 21a2 2 0 0 1-3.46 0" /></>,
                            bg: isDarkMode ? 'rgba(59,130,246,0.1)' : '#EFF6FF'
                        },
                        {
                            label: 'Daily Goal Reminder',
                            active: dailyGoal,
                            onToggle: () => setDailyGoal(!dailyGoal),
                            color: '#10B981',
                            icon: <><Circle cx="12" cy="12" r="10" /><Polyline points="12 6 12 12 16 14" /></>,
                            bg: isDarkMode ? 'rgba(16,185,129,0.1)' : '#ECFDF5'
                        },
                        {
                            label: 'Focus Mode (AI)',
                            active: focusMode,
                            onToggle: () => setFocusMode(!focusMode),
                            color: '#8B5CF6',
                            icon: <><Path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-8 0 4 4 0 0 0-8 0 4 4 0 0 1-8 0" /><Path d="M12 2v10" /></>,
                            bg: isDarkMode ? 'rgba(139,92,246,0.1)' : '#F5F3FF'
                        }
                    ].map((item, idx) => (
                        <View key={idx}>
                            <View style={styles.settingItem}>
                                <View style={styles.settingLeft}>
                                    <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                                        <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={item.color} strokeWidth="2.5">
                                            {item.icon}
                                        </Svg>
                                    </View>
                                    <Text style={[styles.settingLabel, isDarkMode && styles.settingLabelDark]}>{item.label}</Text>
                                </View>
                                <Toggle active={item.active} onToggle={item.onToggle} color={item.color} isDarkMode={isDarkMode} />
                            </View>
                            {idx < 2 && <View style={[styles.divider, isDarkMode && styles.dividerDark]} />}
                        </View>
                    ))}
                </View>
            </View>

            {/* Appearance Group */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>Appearance</Text>
                <View style={[styles.settingsGroup, isDarkMode && styles.settingsGroupDark, { padding: 24 }]}>
                    <View style={styles.settingItemRow}>
                        <View style={styles.settingLeft}>
                            <View style={[styles.iconBox, { backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : '#F3F4F6' }]}>
                                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "white" : "#111827"} strokeWidth="2.5">
                                    <Path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                                </Svg>
                            </View>
                            <Text style={[styles.settingLabel, isDarkMode && styles.settingLabelDark]}>Dark Mode</Text>
                        </View>
                        <Toggle active={isDarkMode} onToggle={onToggleDarkMode} color={isDarkMode ? "#3B82F6" : "#1F2937"} isDarkMode={isDarkMode} />
                    </View>

                    <View style={styles.accentContainer}>
                        <Text style={[styles.settingLabelSmall, isDarkMode && styles.settingLabelDark]}>Accent Color</Text>
                        <View style={styles.colorRow}>
                            {['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B'].map((color, idx) => (
                                <TouchableOpacity key={idx} style={[
                                    styles.colorDot,
                                    { backgroundColor: color },
                                    idx === 1 && styles.activeColorDot
                                ]}>
                                    {idx === 1 && (
                                        <View style={[styles.activeColorInner, { borderColor: isDarkMode ? '#1F2937' : '#FFFFFF' }]} />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>
            </View>

            {/* Safety Group */}
            <View style={styles.section}>
                <Text style={styles.sectionLabel}>Safety</Text>
                <TouchableOpacity
                    activeOpacity={0.8}
                    style={[styles.settingsGroup, isDarkMode && styles.settingsGroupDark, { padding: 24 }]}
                >
                    <View style={styles.settingItemRow}>
                        <View style={styles.settingLeft}>
                            <View style={[styles.iconBox, { backgroundColor: isDarkMode ? 'rgba(59,130,246,0.1)' : '#EFF6FF' }]}>
                                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2.5">
                                    <Path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><Polyline points="17 8 12 3 7 8" /><Line x1="12" x2="12" y1="3" y2="15" />
                                </Svg>
                            </View>
                            <View>
                                <Text style={[styles.settingLabel, isDarkMode && styles.settingLabelDark]}>Cloud Sync</Text>
                                <Text style={styles.settingSubLabel}>Last synced 2 hours ago</Text>
                            </View>
                        </View>
                        <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="3">
                            <Path d="m9 18 6-6-6-6" />
                        </Svg>
                    </View>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                activeOpacity={0.8}
                style={styles.signOutBtnContainer}
            >
                <LinearGradient
                    colors={isDarkMode ? ['rgba(244,63,94,0.15)', 'rgba(244,63,94,0.05)'] : ['#FFF1F2', '#FFE4E6']}
                    style={styles.signOutBtn}
                >
                    <Text style={styles.signOutText}>Sign Out</Text>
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
        marginBottom: 40,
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
    smallAvatarContainer: {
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
    smallAvatarContainerDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    smallAvatar: {
        width: 40,
        height: 40,
        borderRadius: 8,
    },
    profileCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 44,
        padding: 32,
        marginBottom: 40,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.05,
        shadowRadius: 25,
        borderWidth: 1,
        borderColor: '#F9FAFB',
    },
    profileCardDark: {
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderColor: 'rgba(255,255,255,0.05)',
    },
    profileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 24,
    },
    largeAvatarWrapper: {
        position: 'relative',
    },
    largeAvatarContainer: {
        width: 88,
        height: 88,
        borderRadius: 36,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    largeAvatar: {
        width: '100%',
        height: '100%',
    },
    avatarOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0,
    },
    badge: {
        position: 'absolute',
        bottom: -2,
        right: -2,
        padding: 7,
        borderRadius: 14,
        borderWidth: 3,
        borderColor: '#FFFFFF',
    },
    profileText: {
        flex: 1,
    },
    userName: {
        fontSize: 22,
        fontWeight: '900',
        color: '#111827',
        letterSpacing: -0.5,
    },
    userNameDark: {
        color: '#FFFFFF',
    },
    membershipType: {
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
        color: '#6366F1',
        marginVertical: 6,
    },
    userEmail: {
        fontSize: 13,
        fontWeight: '700',
        color: '#9CA3AF',
    },
    changeAvatarBtnContainer: {
        marginTop: 28,
        borderRadius: 22,
        overflow: 'hidden',
    },
    changeAvatarBtn: {
        width: '100%',
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.03)',
    },
    changeAvatarText: {
        fontSize: 12,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
        color: '#94A3B8',
    },
    section: {
        marginBottom: 32,
    },
    sectionLabel: {
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 3,
        color: '#9CA3AF',
        marginBottom: 20,
        paddingHorizontal: 16,
    },
    settingsGroup: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.03,
        shadowRadius: 15,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F9FAFB',
    },
    settingsGroupDark: {
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderColor: 'rgba(255,255,255,0.05)',
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        paddingHorizontal: 24,
    },
    settingItemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    settingLabel: {
        fontSize: 15,
        fontWeight: '900',
        color: '#334155',
        letterSpacing: -0.2,
    },
    settingLabelDark: {
        color: '#CBD5E1',
    },
    settingLabelSmall: {
        fontSize: 15,
        fontWeight: '900',
        color: '#334155',
    },
    settingSubLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: '#94A3B8',
        marginTop: 2,
    },
    divider: {
        height: 1,
        backgroundColor: '#F8FAFC',
        marginHorizontal: 24,
    },
    dividerDark: {
        backgroundColor: 'rgba(255,255,255,0.03)',
    },
    accentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 28,
    },
    colorRow: {
        flexDirection: 'row',
        gap: 14,
    },
    colorDot: {
        width: 26,
        height: 26,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
    },
    activeColorDot: {
        transform: [{ scale: 1.15 }],
    },
    activeColorInner: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 2,
        position: 'absolute',
    },
    signOutBtnContainer: {
        marginTop: 16,
        borderRadius: 32,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#F43F5E',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
    },
    signOutBtn: {
        width: '100%',
        paddingVertical: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(244,63,94,0.1)',
    },
    signOutText: {
        fontSize: 13,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
        color: '#F43F5E',
    }
});

export default SettingsView;
