import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import EditTaskModal from "../components/EditTaskModal";
import SidebarDrawer from "../components/SidebarDrawer";
import TaskItem from "../components/TaskItem";
import { logoutUser } from "../store/authSlice";
import {
  addCustomList,
  addTodo,
  deleteTodo,
  editTodo,
  fetchTodos,
  selectCustomList,
  selectSmartFilter,
  setSearchQuery,
  toggleCompleteTodo,
  toggleImportant,
} from "../store/todoSlice";

export default function TodoScreen() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const {
    items,
    lists,
    activeList,
    smartFilter,
    searchQuery,
    loading,
    error,
  } = useSelector((state) => state.todos);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    dispatch(addTodo({ title: newTaskTitle.trim(), list: activeList }));
    setNewTaskTitle("");
  };

  const currentHeading = smartFilter || activeList;

  const displayedTasks = items.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (smartFilter === "Important") return task.important;
    if (smartFilter === "My Day") return task.list === "Today";
    if (smartFilter === "Tasks" || smartFilter === "Planned") return true;
    if (smartFilter) return true;

    return task.list === activeList;
  });

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Top Header matching Microsoft To Do */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.menuBtn}
            onPress={() => setDrawerOpen(true)}
          >
            <Ionicons name="menu" size={26} color="#788CDE" />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>{currentHeading}</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.topActionBtn}>
            <Ionicons name="person-add-outline" size={18} color="#D1D5DB" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topActionBtn}>
            <Ionicons name="ellipsis-horizontal" size={18} color="#D1D5DB" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tasks List */}
      <View style={styles.listContainer}>
        {error ? (
          <View style={{ alignItems: "center", marginBottom: 10 }}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity
              style={styles.retryBtn}
              onPress={() => dispatch(fetchTodos())}
            >
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#788CDE"
            style={{ marginTop: 40 }}
          />
        ) : (
          <FlatList
            data={displayedTasks}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TaskItem
                task={item}
                onToggleComplete={(t) => dispatch(toggleCompleteTodo(t))}
                onToggleImportant={(id) => dispatch(toggleImportant(id))}
                onEdit={(t) => setEditingTask(t)}
                onDelete={(id) => dispatch(deleteTodo(id))}
              />
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No tasks in {currentHeading}</Text>
            }
          />
        )}
      </View>

      {/* Bottom "+ Add a Task" Bar */}
      <View style={styles.addBar}>
        <Ionicons name="add" size={22} color="#788CDE" />
        <TextInput
          style={styles.addInput}
          placeholder="Add a Task"
          placeholderTextColor="#788CDE"
          value={newTaskTitle}
          onChangeText={setNewTaskTitle}
          onSubmitEditing={handleAddTask}
        />
        {newTaskTitle.trim() ? (
          <TouchableOpacity onPress={handleAddTask}>
            <Text style={styles.addSubmitText}>Add</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <SidebarDrawer
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        user={user}
        items={items}
        lists={lists}
        activeList={activeList}
        smartFilter={smartFilter}
        searchQuery={searchQuery}
        onSearchChange={(q) => dispatch(setSearchQuery(q))}
        onSelectSmart={(key) => dispatch(selectSmartFilter(key))}
        onSelectList={(name) => dispatch(selectCustomList(name))}
        onAddList={(name) => dispatch(addCustomList(name))}
        onLogout={() => dispatch(logoutUser())}
      />

      <EditTaskModal
        visible={!!editingTask}
        task={editingTask}
        onClose={() => setEditingTask(null)}
        onSave={(updated) => dispatch(editTodo(updated))}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#191A1D",
    paddingTop: 50,
    paddingHorizontal: 18,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuBtn: {
    marginRight: 12,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#788CDE",
  },
  headerRight: {
    flexDirection: "row",
  },
  topActionBtn: {
    backgroundColor: "#25262B",
    padding: 8,
    borderRadius: 6,
    marginLeft: 8,
  },
  listContainer: {
    flex: 1,
  },
  emptyText: {
    color: "#6B7280",
    textAlign: "center",
    marginTop: 40,
    fontSize: 14,
  },
  errorText: {
    color: "#F87171",
    fontSize: 13,
  },
  retryBtn: {
    backgroundColor: "#788CDE",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 6,
  },
  retryText: {
    color: "#FFF",
    fontWeight: "600",
  },
  addBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#25262B",
    borderRadius: 6,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 22,
  },
  addInput: {
    flex: 1,
    color: "#F3F4F6",
    marginLeft: 10,
    fontSize: 15,
  },
  addSubmitText: {
    color: "#788CDE",
    fontWeight: "700",
    fontSize: 14,
  },
});