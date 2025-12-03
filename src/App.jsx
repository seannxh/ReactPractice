import { useState } from 'react'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import { useTodos } from './services/useTodo'

import './App.css'

function App() {
   const { todos, addTodos, toggleLike, toggleDone, deleteTodo } = useTodos();

  return (
    <>
      <div>
        <TodoForm addTodo={addTodos}/>
        <TodoList todos={todos} toggleLike={toggleLike} toggleDone={toggleDone} deleteTodo={deleteTodo}/>
      </div>
    </>
  )
}

export default App
