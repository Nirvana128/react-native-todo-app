import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TaskItem({
  task,
  onToggleComplete,
  onToggleImportant,
  onEdit,
  onDelete,
}) {
  return (
    <View style={styles.row}>
      <TouchableOpacity
        onPress={() => onToggleComplete(task)}
        style={styles.circleBtn}
      >
        <Ionicons
          name={task.completed ? "checkmark-circle" : "ellipse-outline"}
          size={22}
          color={task.completed ? "#788CDE" : "#9CA3AF"}
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onEdit(task)} style={styles.titleArea}>
        <Text
          style={[styles.title, task.completed && styles.completedTitle]}
          numberOfLines={2}
        >
          {task.title}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onToggleImportant(task.id)}
        style={styles.iconBtn}
      >
        <Ionicons
          name={task.important ? "star" : "star-outline"}
          size={19}
          color={task.important ? "#788CDE" : "#9CA3AF"}
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onDelete(task.id)}
        style={styles.iconBtn}
      >
        <Ionicons name="trash-outline" size={18} color="#6B7280" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#25262B",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 6,
    marginBottom: 6,
  },
  circleBtn: {
    marginRight: 12,
  },
  titleArea: {
    flex: 1,
  },
  title: {
    color: "#F3F4F6",
    fontSize: 15,
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  iconBtn: {
    paddingLeft: 10,
  },
});