import apiClient from './api';

export default {
    getTodos() {
        return apiClient.get('/todos');
    },
    addTodo(todo) {
        return apiClient.post('/todos', todo);
    },
    updateTodo(id, todo) {
        return apiClient.patch(`/todos/${id}`, todo);
    },
    deleteTodo(id) {
        return apiClient.delete(`/todos/${id}`);
    },
};
