<template>
  <div class="app-container">
    <header class="app-header">
      <h1 class="app-title">Minimal To-Do</h1>
      <p class="app-subtitle">Stay focused, get things done.</p>
    </header>
    
    <main class="app-main">
      <TodoList />
    </main>
  </div>
</template>

<script setup>
import TodoList from './components/TodoList.vue';
</script>

<style scoped>
.app-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 4rem 1rem;
  min-height: 100vh;
}

.app-header {
  margin-bottom: 3rem;
  text-align: center;
}

.app-title {
  font-size: 2.5rem;
  font-weight: 800;
  letter-spacing: -1px;
  margin-bottom: 0.5rem;
}

.app-subtitle {
  color: var(--color-grey-dark);
  font-size: 1rem;
}
</style>
