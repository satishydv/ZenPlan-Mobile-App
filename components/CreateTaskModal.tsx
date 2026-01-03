import React, { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { CATEGORIES } from '../constants';
import { Priority, Task } from '../types';

interface CreateTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (task: Omit<Task, 'id' | 'isCompleted'>) => void;
    initialDate?: string;
    isDarkMode: boolean;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
    isOpen,
    onClose,
    onAdd,
    initialDate,
    isDarkMode
}) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0].name);
    const [priority, setPriority] = useState<Priority>('Medium');
    const [dueDate, setDueDate] = useState('Today');

    useEffect(() => {
        if (initialDate) {
            setDueDate(initialDate);
        }
    }, [initialDate, isOpen]);

    const handleSubmit = () => {
        if (!title.trim()) return;
        onAdd({
            title,
            description,
            category,
            priority,
            dueDate,
        });
        setTitle('');
        setDescription('');
        setCategory(CATEGORIES[0].name);
        setPriority('Medium');
        setDueDate('Today');
    };

    return (
        <Modal
            visible={isOpen}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.modalOverlay}
            >
                <View style={[styles.modalContent, isDarkMode && styles.modalContentDark]}>
                    <View style={styles.glow} />

                    <View style={styles.header}>
                        <Text style={styles.title}>New Task</Text>
                        <TouchableOpacity onPress={onClose} style={[styles.closeBtn, isDarkMode && styles.closeBtnDark]}>
                            <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "white" : "black"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <Line x1="18" y1="6" x2="6" y2="18" /><Line x1="6" y1="6" x2="18" y2="18" />
                            </Svg>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Task Title</Text>
                            <TextInput
                                value={title}
                                onChangeText={setTitle}
                                placeholder="e.g., Design System Update"
                                placeholderTextColor={isDarkMode ? "#4B5563" : "#D1D5DB"}
                                style={[styles.input, isDarkMode && styles.inputDark]}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Description</Text>
                            <TextInput
                                value={description}
                                onChangeText={setDescription}
                                placeholder="Briefly describe the task..."
                                placeholderTextColor={isDarkMode ? "#4B5563" : "#D1D5DB"}
                                multiline
                                numberOfLines={2}
                                style={[styles.input, isDarkMode && styles.inputDark, styles.textArea]}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Category</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                                {CATEGORIES.map((cat) => (
                                    <TouchableOpacity
                                        key={cat.id}
                                        onPress={() => setCategory(cat.name)}
                                        style={[
                                            styles.categoryBtn,
                                            isDarkMode && styles.categoryBtnDark,
                                            category === cat.name && (isDarkMode ? styles.categoryActiveDark : styles.categoryActive)
                                        ]}
                                    >
                                        <Text style={[
                                            styles.categoryText,
                                            category === cat.name ? (isDarkMode ? styles.categoryTextActiveDark : styles.categoryTextActive) : styles.categoryTextInactive
                                        ]}>
                                            {cat.name}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        <View style={styles.gridRow}>
                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Priority</Text>
                                <View style={[styles.input, isDarkMode && styles.inputDark, styles.pickerContainer]}>
                                    {/* Simplfied for now - using generic view with text, in real app would use a picker or selection buttons */}
                                    <View style={styles.priorityRow}>
                                        {(['Low', 'Medium', 'High'] as Priority[]).map(p => (
                                            <TouchableOpacity key={p} onPress={() => setPriority(p)} style={[styles.pPill, priority === p && styles.pPillActive]}>
                                                <Text style={[styles.pText, priority === p && styles.pTextActive]}>{p[0]}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </View>
                            </View>

                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Due Date</Text>
                                <TextInput
                                    value={dueDate}
                                    onChangeText={setDueDate}
                                    placeholder="Today"
                                    placeholderTextColor={isDarkMode ? "#4B5563" : "#D1D5DB"}
                                    style={[styles.input, isDarkMode && styles.inputDark]}
                                />
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={handleSubmit}
                            style={[styles.submitBtn, isDarkMode && styles.submitBtnDark]}
                        >
                            <Text style={[styles.submitBtnText, isDarkMode && styles.submitBtnTextDark]}>Create Task</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'flex-end',
        padding: 16,
    },
    modalContent: {
        backgroundColor: '#F3F4F6', // Light gray/blue base for gradient approximation
        borderRadius: 48,
        padding: 32,
        height: '80%',
        overflow: 'hidden',
    },
    modalContentDark: {
        backgroundColor: '#111111',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    glow: {
        position: 'absolute',
        top: -50,
        right: -50,
        width: 200,
        height: 200,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: 100,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    title: {
        fontSize: 32,
        fontWeight: '900',
        color: '#4F46E5',
        letterSpacing: -1,
    },
    closeBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.5)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeBtnDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    form: {
        flex: 1,
    },
    inputGroup: {
        marginBottom: 24,
    },
    label: {
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
        color: 'rgba(0,0,0,0.4)',
        marginLeft: 8,
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        paddingHorizontal: 20,
        paddingVertical: 16,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000000',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    inputDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        color: '#FFFFFF',
        shadowOpacity: 0,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    categoryScroll: {
        flexDirection: 'row',
    },
    categoryBtn: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        backgroundColor: 'rgba(255,255,255,0.4)',
        marginRight: 8,
    },
    categoryBtnDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.05)',
    },
    categoryActive: {
        backgroundColor: '#000000',
        borderColor: '#000000',
    },
    categoryActiveDark: {
        backgroundColor: '#FFFFFF',
        borderColor: '#FFFFFF',
    },
    categoryText: {
        fontSize: 11,
        fontWeight: '900',
    },
    categoryTextActive: {
        color: '#FFFFFF',
    },
    categoryTextActiveDark: {
        color: '#000000',
    },
    categoryTextInactive: {
        color: '#9CA3AF',
    },
    gridRow: {
        flexDirection: 'row',
        gap: 16,
    },
    pickerContainer: {
        justifyContent: 'center',
        paddingVertical: 12,
    },
    priorityRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    pPill: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 4,
        borderRadius: 8,
    },
    pPillActive: {
        backgroundColor: '#6366F1',
    },
    pText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#9CA3AF',
    },
    pTextActive: {
        color: '#FFFFFF',
    },
    submitBtn: {
        marginTop: 16,
        backgroundColor: '#000000',
        paddingVertical: 20,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
    },
    submitBtnDark: {
        backgroundColor: '#FFFFFF',
    },
    submitBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    submitBtnTextDark: {
        color: '#000000',
    }
});

export default CreateTaskModal;
