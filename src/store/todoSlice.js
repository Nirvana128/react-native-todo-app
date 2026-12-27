import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createTodoApi,
  deleteTodoApi,
  fetchTodosApi,
  updateTodoApi,
} from "../services/todoApi";

export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const data = await fetchTodosApi();
  const defaultLists = ["Today", "Yesterday", "Hello"];
  return data.map((item, index) => ({
    ...item,
    list: defaultLists[index % defaultLists.length],
  }));
});

export const addTodo = createAsyncThunk(
  "todos/addTodo",
  async ({ title, list }) => {
    const created = await createTodoApi(title);
    return { ...created, list: list || "Today" };
  }
);

export const toggleCompleteTodo = createAsyncThunk(
  "todos/toggleComplete",
  async (todo) => {
    const updated = { ...todo, completed: !todo.completed };
    return await updateTodoApi(updated);
  }
);

export const editTodo = createAsyncThunk("todos/editTodo", async (todo) => {
  return await updateTodoApi(todo);
});

export const deleteTodo = createAsyncThunk("todos/deleteTodo", async (id) => {
  return await deleteTodoApi(id);
});

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    lists: ["Today", "Yesterday", "Hello"],
    activeList: "Today",
    smartFilter: null,
    searchQuery: "",
    loading: false,
    error: "",
  },
  reducers: {
    toggleImportant: (state, action) => {
      const task = state.items.find((item) => item.id === action.payload);
      if (task) task.important = !task.important;
    },
    selectCustomList: (state, action) => {
      state.activeList = action.payload;
      state.smartFilter = null;
    },
    selectSmartFilter: (state, action) => {
      state.smartFilter = action.payload;
    },
    addCustomList: (state, action) => {
      const name = action.payload.trim();
      if (name && !state.lists.includes(name)) {
        state.lists.push(name);
      }
      if (name) {
        state.activeList = name;
        state.smartFilter = null;
      }
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load tasks";
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(toggleCompleteTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(editTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  },
});

export const {
  toggleImportant,
  selectCustomList,
  selectSmartFilter,
  addCustomList,
  setSearchQuery,
} = todoSlice.actions;
export default todoSlice.reducer;