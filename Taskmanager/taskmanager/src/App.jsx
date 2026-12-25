
import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  // Manage task list using useState
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Lifecycle behavior and localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Update browser document title
    document.title = `Task Manager (${tasks.length})`;
  }, [tasks]);

  // Display message when component loads
  useEffect(() => {
    console.log("Task Manager Application Loaded!");
  }, []);

  // Add a new task
  const addTask = (taskText) => {
    if (!taskText.trim()) return;

    const newTask = {
      id: Date.now(),
      text: taskText.trim(),
      completed: false
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  // Mark task as completed or incomplete
  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="app-container">
      <div className="task-card">
        <h1>React Task Manager</h1>

        <p className="subtitle">
          Organize your daily tasks efficiently
        </p>

        <TaskForm addTask={addTask} />

        <div className="task-summary">
          <h3>Total Tasks: {tasks.length}</h3>
          <p>
            Completed:{" "}
            {tasks.filter((task) => task.completed).length}
          </p>
          <p>
            Pending:{" "}
            {tasks.filter((task) => !task.completed).length}
          </p>
        </div>

        <TaskList
          tasks={tasks}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      </div>
    </div>
  );
}

export default App;

