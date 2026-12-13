import { useState } from 'react'
import '../css/component.css'

function Counter() {

  const [count, setCount] = useState(0);

  return(
    <div className="counter">
      <p> Counts : {count} </p>
      <div className='btn-row'>
      <button onClick={() => setCount(count+1)} > + </button>
      <button onClick={() => setCount(count > 0? count-1 : 0 )} > - </button>
      <button onClick={() => setCount(0)} > reset </button>
      </div>
    </div>
  )
}

export default Counter