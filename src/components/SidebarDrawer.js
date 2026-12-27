import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SidebarDrawer({
  visible,
  onClose,
  user,
  items,
  lists,
  activeList,
  smartFilter,
  searchQuery,
  onSearchChange,
  onSelectSmart,
  onSelectList,
  onAddList,
  onLogout,
}) {
  const [newListName, setNewListName] = useState("");
  const [addingList, setAddingList] = useState(false);

  const smartMenus = [
    { key: "My Day", icon: "sunny-outline", color: "#9CA3AF" },
    { key: "Important", icon: "star-outline", color: "#F472B6" },
    { key: "Planned", icon: "calendar-outline", color: "#34D399" },
    { key: "Assigned to me", icon: "person-outline", color: "#34D399" },
    { key: "Flagged email", icon: "flag-outline", color: "#F87171" },
    { key: "Tasks", icon: "home-outline", color: "#818CF8" },
  ];

  const handleCreateList = () => {
    if (newListName.trim()) {
      onAddList(newListName.trim());
      setNewListName("");
      setAddingList(false);
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.drawer}>
          {/* User Profile */}
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {(user?.fullName?.[0] || "U").toUpperCase()}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name} numberOfLines={1}>
                {user?.fullName || "User"}
              </Text>
              <Text style={styles.email} numberOfLines={1}>
                {user?.email || "user@email.com"}
              </Text>
            </View>
            <TouchableOpacity onPress={onLogout}>
              <Ionicons name="log-out-outline" size={20} color="#F87171" />
            </TouchableOpacity>
          </View>

          {/* Search */}
          <View style={styles.searchBox}>
            <Ionicons name="search" size={16} color="#9CA3AF" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={onSearchChange}
            />
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Smart Categories */}
            {smartMenus.map((menu) => {
              const isActive = smartFilter === menu.key;
              return (
                <TouchableOpacity
                  key={menu.key}
                  style={[styles.menuItem, isActive && styles.activeItem]}
                  onPress={() => {
                    onSelectSmart(menu.key);
                    onClose();
                  }}
                >
                  <Ionicons name={menu.icon} size={18} color={menu.color} />
                  <Text style={styles.menuText}>{menu.key}</Text>
                </TouchableOpacity>
              );
            })}

            <View style={styles.divider} />

            {/* Custom Lists (Today, Yesterday, Hello...) */}
            {lists.map((listName) => {
              const count = items.filter((t) => t.list === listName).length;
              const isActive = !smartFilter && activeList === listName;
              return (
                <TouchableOpacity
                  key={listName}
                  style={[styles.menuItem, isActive && styles.activeItem]}
                  onPress={() => {
                    onSelectList(listName);
                    onClose();
                  }}
                >
                  <Ionicons name="list-outline" size={18} color="#788CDE" />
                  <Text style={[styles.menuText, { flex: 1 }]}>{listName}</Text>
                  <Text style={styles.countText}>{count}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Bottom + New List */}
          <View style={styles.bottomBar}>
            {addingList ? (
              <View style={styles.newListInputRow}>
                <TextInput
                  style={styles.newListInput}
                  placeholder="List name..."
                  placeholderTextColor="#9CA3AF"
                  value={newListName}
                  onChangeText={setNewListName}
                  onSubmitEditing={handleCreateList}
                  autoFocus
                />
                <TouchableOpacity onPress={handleCreateList}>
                  <Ionicons name="checkmark" size={22} color="#788CDE" />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.newListBtn}
                onPress={() => setAddingList(true)}
              >
                <Ionicons name="add" size={20} color="#D1D5DB" />
                <Text style={styles.newListText}>New List</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Tap outside to close */}
        <TouchableOpacity style={styles.backdrop} onPress={onClose} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  drawer: {
    width: "76%",
    backgroundColor: "#232429",
    paddingTop: 48,
    paddingHorizontal: 14,
    paddingBottom: 20,
    justifyContent: "space-between",
  },
  backdrop: {
    flex: 1,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#788CDE",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  avatarText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },
  name: {
    color: "#F3F4F6",
    fontWeight: "700",
    fontSize: 14,
  },
  email: {
    color: "#9CA3AF",
    fontSize: 11,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2E3036",
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 36,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    color: "#F3F4F6",
    marginLeft: 8,
    fontSize: 13,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginBottom: 2,
  },
  activeItem: {
    backgroundColor: "#34363E",
  },
  menuText: {
    color: "#E5E7EB",
    fontSize: 14,
    marginLeft: 12,
  },
  countText: {
    color: "#9CA3AF",
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: "#34363E",
    marginVertical: 10,
  },
  bottomBar: {
    borderTopWidth: 1,
    borderTopColor: "#34363E",
    paddingTop: 12,
  },
  newListBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  newListText: {
    color: "#E5E7EB",
    fontSize: 14,
    marginLeft: 8,
  },
  newListInputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2E3036",
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 38,
  },
  newListInput: {
    flex: 1,
    color: "#FFF",
    fontSize: 13,
  },
});