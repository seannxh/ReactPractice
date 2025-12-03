import {useState} from 'react';

// logic only 

export const useTodos = () => {
    const [todos, setTodos] = useState([]);

    const addTodos = (text) => {
        const newTodos = {
            id: crypto.randomUUID(),
            text,
            liked: false,
            done: false,
        };
        setTodos(prev => [...prev, newTodos])
    }
    
    const toggleLike = (id) => {
        setTodos(prev => prev.map(todo => todo.id === id ? { ...todo, liked: !todo.liked} : todo))
        console.log("Liked")
    }

    const toggleDone = (id) => {
        setTodos(prev => prev.map(todo => todo.id === id ? 
            {... todo, done: !todo.done} : todo))
            console.log("Done")
    }
    
    const deleteTodo = (id) => {
        setTodos(prev => prev.filter(todo => todo.id !== id))
        console.log("deleted")
    }

    return {
    todos,
    addTodos,
    toggleLike,
    toggleDone,
    deleteTodo,
  };
}
