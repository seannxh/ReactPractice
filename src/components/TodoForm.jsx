import {useState} from "react";
import { useDebounce } from "./search/debounce";



function TodoForm({todos, addTodo}){
const [text, setText] = useState("");

    const debounceQuery = useDebounce(text, 400);

    const filteredTodo = todos.filter(
        (todo) => todo.text.toLowerCase().includes(debounceQuery.toLowerCase()))

        
    const handleInputChange = (e) => {
        setText(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTodo(text);
        setText("");
    }

    return (
        <>
            <div>
                <form onSubmit={handleSubmit}>
                    <input
                    value={text}
                    onChange={handleInputChange}
                    placeholder="Add a Task..."
                    />
                    <button type="submit">Submit</button>
                </form>

                <ul>
                    {filteredTodo.map(todo => <li key={todo.id}>
                        {todo.text}
                    </li>)}
                </ul>
            </div>
        </>
    )
}
export default TodoForm