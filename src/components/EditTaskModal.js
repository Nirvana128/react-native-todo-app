import React, { useEffect, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "../constants/theme";

export default function EditTaskModal({ visible, task, onClose, onSave }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (task) setText(task.title);
  }, [task]);

  const handleSave = () => {
    if (!text.trim()) return;
    onSave({ ...task, title: text.trim() });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Edit Task</Text>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Task title"
            placeholderTextColor={COLORS.textMuted}
            autoFocus
          />
          <View style={styles.row}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: COLORS.todoCard,
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textLight,
    marginBottom: 14,
  },
  input: {
    backgroundColor: COLORS.todoInputBg,
    color: COLORS.textLight,
    borderRadius: 8,
    paddingHorizontal: 14,
    height: 46,
    fontSize: 15,
    marginBottom: 18,
  },
  row: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  cancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 10,
  },
  saveBtn: {
    backgroundColor: COLORS.todoAccent,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  btnText: {
    color: COLORS.white,
    fontWeight: "600",
  },
});