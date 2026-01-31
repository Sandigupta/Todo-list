<template>
  <div :class="['task-item', { completed: task.completed }]">
    <div class="task-content">
      <div class="checkbox-wrapper" @click="$emit('toggle', task)">
        <div class="checkbox">
          <span v-if="task.completed" class="check-icon">✓</span>
        </div>
      </div>
      <div class="task-details">
         <div v-if="!isEditing" 
              class="task-title" 
              @dblclick="startEditing"
              title="Double click to edit"
         >
            {{ task.title }}
         </div>
         <input 
           v-else 
           ref="editInput"
           v-model="editedTitle" 
           @blur="saveEdit" 
           @keyup.enter="saveEdit" 
           @keyup.esc="cancelEdit"
           class="edit-input"
         />
         <span class="task-date">{{ formatDate(task.createdAt) }}</span>
      </div>
    </div>
    <button class="delete-btn" @click="$emit('delete', task.id)" title="Delete Task">
      ✕
    </button>
  </div>
</template>

<script setup>
import { defineProps, ref, nextTick, defineEmits } from 'vue';

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['toggle', 'delete', 'update']);

const isEditing = ref(false);
const editedTitle = ref('');
const editInput = ref(null);

const startEditing = () => {
  if (props.task.completed) return; // Prevent editing completed tasks? Optional. Let's allow it.
  editedTitle.value = props.task.title;
  isEditing.value = true;
  nextTick(() => {
    editInput.value.focus();
  });
};

const saveEdit = () => {
  if (!isEditing.value) return; // Already saved
  const newTitle = editedTitle.value.trim();
  if (newTitle && newTitle !== props.task.title) {
    emit('update', { id: props.task.id, title: newTitle });
  }
  isEditing.value = false;
};

const cancelEdit = () => {
  isEditing.value = false;
  editedTitle.value = '';
};

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};
</script>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  padding: 1rem;
  border-bottom: 1px solid var(--color-grey-light);
  transition: all 0.2s ease;
}

.task-item:hover {
  background-color: #fafafa;
}

.task-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
}

.checkbox-wrapper {
  cursor: pointer;
}

.checkbox {
  width: 24px;
  height: 24px;
  border: 2px solid var(--color-grey-medium);
  border-radius: 50%; /* Rounded for modern look, or square for strict minimal? Let's go rounded */
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.task-item.completed .checkbox {
  background-color: var(--color-accent-green);
  border-color: var(--color-accent-green);
}

.check-icon {
  color: white;
  font-size: 14px;
  font-weight: bold;
}

.task-details {
  display: flex;
  flex-direction: column;
}

.task-title {
  font-size: 1rem;
  color: var(--color-text);
  transition: color 0.2s;
}

.task-item.completed .task-title {
  text-decoration: line-through;
  color: var(--color-grey-medium);
}

.task-date {
  font-size: 0.75rem;
  color: var(--color-grey-dark);
}

.delete-btn {
  color: var(--color-grey-medium);
  font-size: 1.2rem;
  padding: 0.5rem;
  transition: color 0.2s;
}

.delete-btn:hover {
  color: var(--color-accent-red);
}

.edit-input {
  font-size: 1rem;
  padding: 0.2rem 0.5rem;
  margin: -0.2rem -0.5rem;
  border: 1px solid var(--color-grey-dark);
  border-radius: 4px;
  width: 100%;
  font-family: inherit;
  color: var(--color-text);
}

.task-title {
  cursor: text;
}
</style>
