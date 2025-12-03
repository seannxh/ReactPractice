


function TodoItem({todo, toggleLike, toggleDone, deleteTodo}) {

    return (
        <>
            <div>
                <li>
                    <span>{todo.text}</span>
                    <button onClick={() => toggleLike(todo.id)}> {todo.liked ? "❤️ Liked" : "🤍 Like"}</button>
                    <button onClick={() => toggleDone(todo.id)}>{todo.done ? "✔️ Done" : "⬜ Not Done"}</button>
                    <button onClick={() => deleteTodo(todo.id)}>❌ Delete</button>
                </li>
            </div>
        </>
    )
}
export default TodoItem