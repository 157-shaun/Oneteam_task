
import React, { useState } from "react";

function TaskForm({ addTask }) {
  const [task, setTask] = useState("");

  // Handle input changes
  const handleChange = (event) => {
    setTask(event.target.value);
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    if (task.trim() === "") {
      return;
    }

    addTask(task);
    setTask("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task..."
        value={task}
        onChange={handleChange}
      />

      <button type="submit">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
