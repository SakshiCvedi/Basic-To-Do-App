import { useState } from "react";

export default function App() {

  const [tasks, setTasks] = useState([
    "Learn React",
    "Practice JSX"
  ]);

  const [newTask, setNewTask] = useState("");

  function addTask() {

    if(newTask.trim() === "") return;

    setTasks([...tasks, newTask]);

    setNewTask("");
  }



  return (
    <div style={{ padding: "40px" }}>

      <h1>Todo App</h1>

      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter task"
      />

      <button
        onClick={addTask}
        style={{ marginLeft: "10px" }}
      >
        Add Task
      </button>

      <div style={{textAlign:"left", marginLeft:"120px", marginTop: "20px" }}>

        {tasks.map((task, index) => (
          <p key={index}>
            {index+1}. {task}
          </p>
        ))}

      </div>

    </div>
  );
}