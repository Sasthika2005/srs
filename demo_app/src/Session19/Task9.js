//DynamicUseCaseState
import React, { useState } from 'react'

const Task9 = () => {
    const[name,setName]=useState("")
    const handle=(e)=>
    {
        setName(e.target.value)
    }
  return (
    <div>
        <input onChange={handle}></input>
        <h1>{name}</h1>
    </div>
  )
}

export default Task9