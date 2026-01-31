<template>
  <div class="todo-list-container">
    <div class="add-task-wrapper">
      <input 
        v-model="newTaskTitle" 
        @keyup.enter="addTask"
        placeholder="Add a new task..." 
        class="task-input"
      />
      <button @click="addTask" class="add-btn" :disabled="!newTaskTitle.trim()">
        +
      </button>
    </div>

    <div v-if="loading" class="loading">Loading tasks...</div>
    
    <div v-else class="tasks-wrapper">
      <div v-if="pendingTasks.length > 0">
        <h3 class="section-title">Pending</h3>
        <TaskItem 
          v-for="task in pendingTasks" 
          :key="task.id" 
          :task="task" 
          @toggle="toggleTask" 
          @update="updateTaskTitle"
          @delete="removeTask"
        />
      </div>
      
      <div v-if="completedTasks.length > 0" class="completed-section">
        <h3 class="section-title">Completed</h3>
        <TaskItem 
          v-for="task in completedTasks" 
          :key="task.id" 
          :task="task" 
          @toggle="toggleTask" 
          @update="updateTaskTitle"
          @delete="removeTask"
        />
      </div>

      <div v-if="todos.length === 0" class="empty-state">
        No tasks yet. Add one above!
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import todoService from '../services/todoService';
import TaskItem from './TaskItem.vue';

const todos = ref([]);
const newTaskTitle = ref('');
const loading = ref(true);

const pendingTasks = computed(() => todos.value.filter(t => !t.completed).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
const completedTasks = computed(() => todos.value.filter(t => t.completed).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));

const fetchTodos = async () => {
  loading.value = true;
  try {
    const response = await todoService.getTodos();
    todos.value = response.data;
  } catch (error) {
    console.error('Error fetching todos:', error);
  } finally {
    loading.value = false;
  }
};

const addTask = async () => {
  if (!newTaskTitle.value.trim()) return;
  
  const newTask = {
    title: newTaskTitle.value,
    completed: false,
    createdAt: new Date().toISOString()
  };

  try {
    const response = await todoService.addTodo(newTask);
    todos.value.push(response.data); // JSON Server returns the created object
    newTaskTitle.value = '';
  } catch (error) {
    console.error('Error adding todo:', error);
  }
};

const toggleTask = async (task) => {
  const originalStatus = task.completed;
  // Optimistic update
  task.completed = !task.completed;
  
  try {
    await todoService.updateTodo(task.id, { completed: task.completed });
  } catch (error) {
    task.completed = originalStatus; // Revert on error
    console.error('Error updating todo:', error);
  }
};



const updateTaskTitle = async ({ id, title }) => {
  const task = todos.value.find(t => t.id === id);
  if (!task) return;
  
  const originalTitle = task.title;
  task.title = title; // Optimistic update
  
  try {
    await todoService.updateTodo(id, { title });
  } catch (error) {
    task.title = originalTitle; // Revert
    console.error('Error updating task title:', error);
  }
};

const removeTask = async (id) => {
  try {
    await todoService.deleteTodo(id);
    todos.value = todos.value.filter(t => t.id !== id);
  } catch (error) {
    console.error('Error deleting todo:', error);
  }
};

onMounted(() => {
  fetchTodos();
});
</script>

<style scoped>
.todo-list-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05); /* Soft, premium shadow */
  overflow: hidden;
  padding-bottom: 2rem;
}

.add-task-wrapper {
  display: flex;
  padding: 1.5rem;
  /* border-bottom: 1px solid var(--color-grey-light); */
  gap: 0.5rem;
}

.task-input {
  flex: 1;
  font-size: 1rem;
  padding: 0.75rem 1rem;
  color: var(--color-text);
  background-color: var(--color-grey-light);
  border: 1px solid transparent; /* Reserve space for border */
  border-radius: 99px; /* Pill shape */
  transition: all 0.2s ease;
}

.task-input:focus {
  background-color: white;
  border: 2px solid #000; /* Black focus border */
  outline: none;
}

.task-input::placeholder {
  color: var(--color-grey-dark);
}

.add-btn {
  background-color: #ecf0f1; /* Light grey */
  color: #2c3e50; /* Dark text */
  width: 48px;
  height: 48px;
  border-radius: 12px;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.add-btn:hover {
  opacity: 0.8;
}

.add-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.tasks-wrapper {
  padding: 0;
}

.section-title {
  padding: 1rem 1.5rem 0.5rem;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-grey-dark);
  font-weight: 600;
}

.empty-state {
  padding: 3rem;
  text-align: center;
  color: var(--color-grey-medium);
}

.loading {
  padding: 2rem;
  text-align: center;
  color: var(--color-grey-medium);
}
</style>
