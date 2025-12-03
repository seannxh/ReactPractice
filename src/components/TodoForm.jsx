import {useState} from "react";


function TodoForm({addTodo}){
const [text, setText] = useState("");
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
            </div>
        </>
    )
}
export default TodoForm