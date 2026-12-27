import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
});

export const fetchTodosApi = async () => {
  const response = await apiClient.get("/todos?limit=8");
  return response.data.todos.map((item) => ({
    id: item.id,
    title: item.todo,
    completed: item.completed,
    important: false,
  }));
};

export const createTodoApi = async (title) => {
  try {
    const response = await apiClient.post("/todos/add", {
      todo: title,
      completed: false,
      userId: 1,
    });
    return {
      id: Date.now(),
      title: response.data.todo || title,
      completed: false,
      important: false,
    };
  } catch (error) {
    return {
      id: Date.now(),
      title,
      completed: false,
      important: false,
    };
  }
};

export const updateTodoApi = async (todo) => {
  try {
    await apiClient.put(`/todos/${todo.id}`, {
      todo: todo.title,
      completed: todo.completed,
    });
    return todo;
  } catch (error) {
    return todo;
  }
};

export const deleteTodoApi = async (id) => {
  try {
    await apiClient.delete(`/todos/${id}`);
    return id;
  } catch (error) {
    return id;
  }
};