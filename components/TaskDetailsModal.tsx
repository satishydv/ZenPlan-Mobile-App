import React, { useEffect, useState } from 'react';
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { Priority, Task } from '../types';

interface TaskDetailsModalProps {
    task: Task | null;
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (updatedTask: Task) => void;
    onDelete: (id: string) => void;
    onToggleComplete: (id: string) => void;
    isDarkMode: boolean;
}

const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({
    task,
    isOpen,
    onClose,
    onUpdate,
    onDelete,
    onToggleComplete,
    isDarkMode
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTask, setEditedTask] = useState<Task | null>(null);

    useEffect(() => {
        if (task) {
            setEditedTask({ ...task });
            setIsEditing(false);
        }
    }, [task]);

    if (!isOpen || !task || !editedTask) return null;

    const handleSave = () => {
        if (editedTask) {
            onUpdate(editedTask);
            setIsEditing(false);
        }
    };

    const getPriorityColor = (p: Priority) => {
        switch (p) {
            case 'High': return { color: '#EF4444', bg: isDarkMode ? 'rgba(239, 68, 68, 0.1)' : '#FEF2F2', border: 'rgba(239, 68, 68, 0.2)' };
            case 'Medium': return { color: '#F59E0B', bg: isDarkMode ? 'rgba(245, 158, 11, 0.1)' : '#FFFBEB', border: 'rgba(245, 158, 11, 0.2)' };
            case 'Low': return { color: '#3B82F6', bg: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : '#EFF6FF', border: 'rgba(59, 130, 246, 0.2)' };
        }
    };

    const priorityStyle = getPriorityColor(task.priority);

    return (
        <Modal
            visible={isOpen}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, isDarkMode && styles.modalContentDark]}>
                    <View style={[styles.modalHeader, isDarkMode && styles.modalHeaderDark]}>
                        <View style={styles.glow} />
                        <View style={styles.headerRow}>
                            <Text style={[styles.headerTitle, isDarkMode && styles.headerTitleDark]}>Task Insight</Text>
                            <TouchableOpacity onPress={onClose} style={[styles.closeBtn, isDarkMode && styles.closeBtnDark]}>
                                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDarkMode ? "white" : "black"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <Line x1="18" y1="6" x2="6" y2="18" /><Line x1="6" y1="6" x2="18" y2="18" />
                                </Svg>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Text style={styles.label}>Title</Text>
                                {!isEditing && (
                                    <TouchableOpacity onPress={() => setIsEditing(true)}>
                                        <Text style={styles.editBtn}>Edit</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                            {isEditing ? (
                                <TextInput
                                    value={editedTask.title}
                                    onChangeText={text => setEditedTask({ ...editedTask, title: text })}
                                    style={[styles.input, isDarkMode && styles.inputDark, styles.titleInput]}
                                />
                            ) : (
                                <Text style={[
                                    styles.titleValue,
                                    isDarkMode && styles.titleValueDark,
                                    task.isCompleted && styles.completedText
                                ]}>
                                    {task.title}
                                </Text>
                            )}
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Description</Text>
                            {isEditing ? (
                                <TextInput
                                    value={editedTask.description}
                                    onChangeText={text => setEditedTask({ ...editedTask, description: text })}
                                    multiline
                                    style={[styles.input, isDarkMode && styles.inputDark, styles.descInput]}
                                />
                            ) : (
                                <Text style={[styles.descValue, isDarkMode && styles.descValueDark]}>
                                    {task.description || "No description provided."}
                                </Text>
                            )}
                        </View>

                        <View style={styles.gridRow}>
                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Category</Text>
                                {isEditing ? (
                                    <View style={[styles.input, isDarkMode && styles.inputDark, { height: 44, justifyContent: 'center' }]}>
                                        <Text style={[styles.pickerPlaceholder, isDarkMode && styles.pickerPlaceholderDark]}>{editedTask.category}</Text>
                                    </View>
                                ) : (
                                    <View style={[styles.tag, isDarkMode && styles.tagDark]}>
                                        <Text style={[styles.tagText, isDarkMode && styles.tagTextDark]}>{task.category}</Text>
                                    </View>
                                )}
                            </View>

                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Priority</Text>
                                {isEditing ? (
                                    <View style={[styles.input, isDarkMode && styles.inputDark, { height: 44, justifyContent: 'center' }]}>
                                        <Text style={[styles.pickerPlaceholder, isDarkMode && styles.pickerPlaceholderDark]}>{editedTask.priority}</Text>
                                    </View>
                                ) : (
                                    <View style={[styles.tag, { backgroundColor: priorityStyle.bg, borderColor: priorityStyle.border }]}>
                                        <Text style={[styles.tagText, { color: priorityStyle.color }]}>{task.priority}</Text>
                                    </View>
                                )}
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Scheduled At</Text>
                            {isEditing ? (
                                <TextInput
                                    value={editedTask.timeRange || ''}
                                    onChangeText={text => setEditedTask({ ...editedTask, timeRange: text })}
                                    placeholder="e.g. 09:00 - 10:30"
                                    placeholderTextColor={isDarkMode ? "#4B5563" : "#D1D5DB"}
                                    style={[styles.input, isDarkMode && styles.inputDark]}
                                />
                            ) : (
                                <Text style={[styles.timeValue, isDarkMode && styles.timeValueDark]}>
                                    {task.timeRange || 'Not specified'}
                                </Text>
                            )}
                        </View>

                        <View style={styles.footerActions}>
                            {isEditing ? (
                                <View style={styles.editActions}>
                                    <TouchableOpacity onPress={() => setIsEditing(false)} style={[styles.cancelBtn, isDarkMode && styles.cancelBtnDark]}>
                                        <Text style={styles.cancelBtnText}>Cancel</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={handleSave} style={[styles.saveBtn, isDarkMode && styles.saveBtnDark]}>
                                        <Text style={[styles.saveBtnText, isDarkMode && styles.saveBtnTextDark]}>Save Changes</Text>
                                    </TouchableOpacity>
                                </View>
                            ) : (
                                <>
                                    <TouchableOpacity
                                        onPress={() => onToggleComplete(task.id)}
                                        style={[
                                            styles.completeBtn,
                                            task.isCompleted ? styles.completeBtnActive : (isDarkMode ? styles.completeBtnDark : styles.completeBtnLight)
                                        ]}
                                    >
                                        <Text style={[
                                            styles.completeBtnText,
                                            task.isCompleted ? styles.completeBtnTextActive : (isDarkMode ? styles.completeBtnTextDark : styles.completeBtnTextLight)
                                        ]}>
                                            {task.isCompleted ? 'Redo Task' : 'Complete Task'}
                                        </Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => onDelete(task.id)} style={[styles.deleteBtn, isDarkMode && styles.deleteBtnDark]}>
                                        <Text style={styles.deleteText}>Delete Permanently</Text>
                                    </TouchableOpacity>
                                </>
                            )}
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    modalContent: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 48,
        overflow: 'hidden',
        elevation: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
    },
    modalContentDark: {
        backgroundColor: '#111111',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    modalHeader: {
        height: 120,
        backgroundColor: '#F3F4F6',
        justifyContent: 'flex-end',
        padding: 32,
        position: 'relative',
        overflow: 'hidden',
    },
    modalHeaderDark: {
        backgroundColor: '#1A1A1A',
    },
    glow: {
        position: 'absolute',
        top: -40,
        right: -40,
        width: 120,
        height: 120,
        backgroundColor: 'rgba(255,255,255,0.4)',
        borderRadius: 60,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 10,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: '#111827',
    },
    headerTitleDark: {
        color: '#FFFFFF',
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
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    modalBody: {
        padding: 32,
    },
    inputGroup: {
        marginBottom: 24,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    label: {
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
        color: '#9CA3AF',
    },
    editBtn: {
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        color: '#4F46E5',
        letterSpacing: 1,
    },
    input: {
        backgroundColor: '#F9FAFB',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 14,
        fontWeight: '700',
        color: '#111827',
    },
    inputDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        color: '#FFFFFF',
    },
    titleInput: {
        fontSize: 18,
        fontWeight: '900',
    },
    titleValue: {
        fontSize: 20,
        fontWeight: '900',
        color: '#111827',
    },
    titleValueDark: {
        color: '#FFFFFF',
    },
    descInput: {
        height: 100,
        textAlignVertical: 'top',
    },
    descValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
        lineHeight: 20,
    },
    descValueDark: {
        color: '#9CA3AF',
    },
    gridRow: {
        flexDirection: 'row',
        gap: 16,
    },
    tag: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        alignSelf: 'flex-start',
    },
    tagDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    tagText: {
        fontSize: 12,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 1,
        color: '#4B5563',
    },
    tagTextDark: {
        color: '#D1D5DB',
    },
    timeValue: {
        fontSize: 14,
        fontWeight: '900',
        color: '#111827',
    },
    timeValueDark: {
        color: '#D1D5DB',
    },
    footerActions: {
        marginTop: 24,
        gap: 12,
    },
    editActions: {
        flexDirection: 'row',
        gap: 12,
    },
    cancelBtn: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
    },
    cancelBtnDark: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    cancelBtnText: {
        fontSize: 12,
        fontWeight: '900',
        textTransform: 'uppercase',
        color: '#9CA3AF',
    },
    saveBtn: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 20,
        backgroundColor: '#000000',
        alignItems: 'center',
    },
    saveBtnDark: {
        backgroundColor: '#FFFFFF',
    },
    saveBtnText: {
        fontSize: 12,
        fontWeight: '900',
        textTransform: 'uppercase',
        color: '#FFFFFF',
    },
    saveBtnTextDark: {
        color: '#000000',
    },
    completeBtn: {
        width: '100%',
        paddingVertical: 20,
        borderRadius: 24,
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    completeBtnLight: {
        backgroundColor: '#000000',
    },
    completeBtnDark: {
        backgroundColor: '#FFFFFF',
    },
    completeBtnActive: {
        backgroundColor: '#10B981',
        shadowColor: '#10B981',
    },
    completeBtnText: {
        fontSize: 13,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    completeBtnTextLight: {
        color: '#FFFFFF',
    },
    completeBtnTextDark: {
        color: '#000000',
    },
    completeBtnTextActive: {
        color: '#FFFFFF',
    },
    deleteBtn: {
        width: '100%',
        paddingVertical: 16,
        borderRadius: 20,
        backgroundColor: '#FFF1F2',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FFE4E6',
    },
    deleteBtnDark: {
        backgroundColor: 'rgba(244,63,94,0.1)',
        borderColor: 'rgba(244,63,94,0.1)',
    },
    deleteText: {
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        color: '#F43F5E',
        letterSpacing: 1.5,
    },
    completedText: {
        textDecorationLine: 'line-through',
        opacity: 0.4,
    },
    pickerPlaceholder: {
        fontSize: 14,
        fontWeight: '700',
        color: '#111827',
    },
    pickerPlaceholderDark: {
        color: '#FFFFFF',
    }
});

export default TaskDetailsModal;
