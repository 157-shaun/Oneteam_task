
import React from "react";

function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <div className="task-item">

      <span
        className={
          task.completed
            ? "task-text completed"
            : "task-text"
        }
      >
        {task.text}
      </span>

      <div className="task-actions">
        <button
          className="complete-btn"
          onClick={() => toggleTask(task.id)}
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>

    </div>
  );
}

export default TaskItem;
