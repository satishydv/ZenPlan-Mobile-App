import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
    Dimensions,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { CategoryIcon, HomeIcon, ScheduleIcon, SettingsIcon, StatsIcon } from '../constants';
import { ViewType } from '../types';

const { width } = Dimensions.get('window');

interface NavigationProps {
    currentView: ViewType;
    setView: (view: ViewType) => void;
    isDarkMode: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView, isDarkMode }) => {
    const tabs: { id: ViewType; label: string; icon: (props: any) => React.ReactNode }[] = [
        { id: 'Home', label: 'Home', icon: HomeIcon },
        { id: 'Schedule', label: 'Schedule', icon: ScheduleIcon },
        { id: 'Categories', label: 'Vault', icon: CategoryIcon },
        { id: 'Stats', label: 'Stats', icon: StatsIcon },
        { id: 'Settings', label: 'Zen', icon: SettingsIcon },
    ];

    return (
        <View style={styles.container}>
            <BlurView
                intensity={Platform.OS === 'ios' ? 40 : 100}
                tint={isDarkMode ? 'dark' : 'light'}
                style={styles.navBlur}
            >
                <View style={[styles.navInner, isDarkMode && styles.navInnerDark]}>
                    {tabs.map((tab) => {
                        const isActive = currentView === tab.id;
                        const Icon = tab.icon;

                        return (
                            <TouchableOpacity
                                key={tab.id}
                                onPress={() => setView(tab.id)}
                                activeOpacity={0.8}
                                style={[
                                    styles.tabButton,
                                    isActive && styles.tabButtonActive
                                ]}
                            >
                                {isActive ? (
                                    <LinearGradient
                                        colors={isDarkMode ?
                                            ['rgba(99, 102, 241, 0.5)', 'rgba(139, 92, 246, 0.4)'] :
                                            ['rgba(99, 102, 241, 0.8)', 'rgba(139, 92, 246, 0.7)']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.activeGradient}
                                    >
                                        <View style={styles.tabContent}>
                                            <Icon
                                                width={18}
                                                height={18}
                                                color="#FFFFFF"
                                                strokeWidth={3}
                                            />
                                            <Text style={styles.tabLabel}>{tab.label}</Text>
                                        </View>
                                    </LinearGradient>
                                ) : (
                                    <View style={styles.inactiveTab}>
                                        <Icon
                                            width={22}
                                            height={22}
                                            color={isDarkMode ? '#6B7280' : '#9CA3AF'}
                                            strokeWidth={2.5}
                                        />
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        zIndex: 100,
    },
    navBlur: {
        borderRadius: 36,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
    },
    navInner: {
        flexDirection: 'row',
        padding: 5,
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255,255,255,0.7)',
    },
    navInnerDark: {
        backgroundColor: 'rgba(10,10,10,0.85)',
        borderColor: 'rgba(255,255,255,0.08)',
    },
    tabButton: {
        height: 48,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabButtonActive: {
        flex: 2.8,
    },
    activeGradient: {
        flex: 1,
        width: '100%',
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.3)',
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    tabContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
    },
    tabLabel: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: -0.2,
    },
    inactiveTab: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default Navigation;
