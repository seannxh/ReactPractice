import TodoItem from './TodoItem';
function TodoList({todos, toggleLike, toggleDone, deleteTodo}) {
    return (
        <>
        <div>
            <ul>
            {todos.map(todo => (
                <TodoItem
                key={todo.id}
                todo={todo}
                toggleLike={toggleLike}
                toggleDone={toggleDone}
                deleteTodo={deleteTodo}
                />
            ))}
            </ul>
        </div>
        </>
    )
}
export default TodoList