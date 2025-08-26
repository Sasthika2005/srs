//Task 7
import React, { useState } from 'react'

const Update = () => {
    const[count,setCount]=useState(0);
    const handleAdd=()=>{
        setCount(count+1);
    }
  return (
    <div>
        <center>
       <button onClick={handleAdd}>+</button>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count-1)}>-</button>
        </center>
        
    </div>
  )
}

export default Update