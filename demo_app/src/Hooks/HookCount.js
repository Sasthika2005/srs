import React, { useState } from 'react'

const HookCount = () => {

        const[update,setUpdate]=useState(0);
    
        const handleAdd=()=>{
            setUpdate(update+1);
        }
        
  return (
    <div>
        <center>
            <button onClick={handleAdd}>+</button><br></br>
            {/* internal */}
            <h1>{update}</h1><br></br>
            {/* inline */}
            <button onClick={()=>setUpdate(update-1)}>-</button>
        </center>
    </div>
  )
}

export default HookCount
