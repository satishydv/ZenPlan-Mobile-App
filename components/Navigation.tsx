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
                                        colors={['#3B82F6', '#6366F1', '#8B5CF6']}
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
        bottom: 30,
        left: 20,
        right: 20,
        zIndex: 100,
    },
    navBlur: {
        borderRadius: 40,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    navInner: {
        flexDirection: 'row',
        padding: 6,
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255,255,255,0.7)',
    },
    navInnerDark: {
        backgroundColor: 'rgba(26,26,26,0.85)',
        borderColor: 'rgba(255,255,255,0.05)',
    },
    tabButton: {
        height: 52,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabButtonActive: {
        flex: 2.5,
    },
    activeGradient: {
        flex: 1,
        width: '100%',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 16,
    },
    tabLabel: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    inactiveTab: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default Navigation;
