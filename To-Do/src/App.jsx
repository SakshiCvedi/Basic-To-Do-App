import { useState } from "react";

export default function App(){

  const [tasks, setTask] = useState(
    ["Learn React in 7 Days",
      "Make one project"
    ]
  );

  const [newTask, setNewTask] = useState("");

  function addTask(){

    if(newTask.trim()==="") return;

    setTask([...tasks, newTask]);
    setNewTask("");
  }

  function delTask(indexToDel){

    const updatedTasks = tasks.filter((task, index) => index !== indexToDel);

    setTask(updatedTasks);

  }

  return (
    <div>
      <h1>To Do App</h1>

      <h2>Make Things Happen!</h2>
      <input 
      placeholder="Enter Task..." 
      value={newTask}
      onChange={(e)=> setNewTask(e.target.value)}
      type="text"
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          addTask();
        }
      }}
      />

      <button onClick={addTask} style={{marginLeft:"20px", backgroundColor:"pink"}}>
        Add task
      </button> 

      <div style={{marginTop:"40px", paddingLeft:"20px", paddingTop:"10px" ,textAlign:"left", marginLeft:"200px", 
        border:"2px solid black", width:"300px", height:"auto", borderRadius:"12px",
        backgroundColor:"pink", color:"black",
        }}>

        {tasks.map((task, index) => (
          <div key={index} 
          style= {{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px", marginRight:"20px"}}>
             {index+1}. {task}

        <button onClick={() => delTask(index)}>
                Delete
        </button>
            </div>

        ))}
      </div>
      
    </div>
  )


}