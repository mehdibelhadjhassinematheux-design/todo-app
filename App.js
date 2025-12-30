import React, { useState } from 'react';
import './App.css';

const App = () => {
  // State to hold the tasks
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Learn React', completed: false },
    { id: 2, title: 'Build a To-Do List App', completed: false }
  ]);

  // Add a new task
  const addTask = (title) => {
    if (title.trim() !== '') {
      const newTask = {
        id: tasks.length + 1,
        title,
        completed: false
      };
      setTasks([...tasks, newTask]);
    }
  };

  // Toggle completion status of a task
  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="App">
      <h1>To-Do List</h1>

      <input
        type="text"
        placeholder="Enter a task"
        id="taskInput"
      />
      <button onClick={() => {
        const inputElement = document.getElementById('taskInput');
        addTask(inputElement.value);
        inputElement.value = '';  // Clear input after adding
      }}>Add Task</button>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            {task.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;