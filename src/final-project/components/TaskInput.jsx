import { useState } from "react";

function TaskInput({ onAddTask }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    onAddTask(input);
    setInput("");
  };

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
}

export default TaskInput;
