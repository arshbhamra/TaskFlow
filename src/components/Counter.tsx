import { useState } from 'react'
import '../css/component.css'

function Counter() {

  const [tasks, setTasks] = useState([
    { id: 1, name: "take a walk", completed: false },
    { id: 2, name: "sleep early", completed: true },
  ]);

  const [text, setText] = useState("");
  // const [count, setCount] = useState(0);

  function addTask(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now(), name: trimmed, completed: false },
    ]);
    setText("");
  }

  function deleteTask(id: number){
    setTasks( (prev) => prev.filter( (task) => task.id !== id));
  }

  function toggleTask(id: number){  
    setTasks( (prev) => prev.map( (task) =>
    task.id === id ? {...task, completed: !task.completed} : task, ))
  }

  return (
    <>
      {/* <div className="counter">
        <p> Counts : {count} </p>
        <div className='btn-row'>
          <button onClick={() => setCount(count + 1)} > + </button>
          <button onClick={() => setCount(count > 0 ? count - 1 : 0)} > - </button>
          <button onClick={() => setCount(0)} > reset </button>
        </div>
      </div> */}

      <div className="Task">

        <div className='<input-field'>
          <form onSubmit={addTask}>
            <input type="text" value={text}
              onChange={(e) => setText(e.target.value)}>
            </input>
            <button type="submit">Add</button>
          </form>
        </div>

        <div className="tasks-list">
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                <label>
                  <input type="checkbox" checked={task.completed} onClick={ () => toggleTask(task.id)}></input>
                  <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                    {task.name}
                  </span>
                </label>

                <button type="button" onClick={() => deleteTask(task.id)}> delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default Counter
