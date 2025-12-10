import { useState } from 'react';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const handleAddTodo = () => {
    if (input.trim()) {
      setTodos([...todos, input]);
      setInput('');
    }
  };

  const handleDeleteTodo = (todo) => {
    setTodos(todos.filter((i) => i !== todo));
  };

  return (
    <div>
      <h1>Todo List</h1>
    <input
    type="text"
    value={input}
    onChange={(e) => setInput(e.target.value)}
    placeholder="Enter a new task"
    />
    <button onClick={handleAddTodo}>Add Todo</button>
    <ul>
      {todos.map((todo, i) => (
        <li key={i}>
          {todo}
          <button onClick={() => handleDeleteTodo(todo)}>Delete</button>
        </li>
      ))}
    </ul>
    </div>
  )
}

export default App;
