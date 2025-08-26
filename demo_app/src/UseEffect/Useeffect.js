//task 8
import React, { useEffect, useState } from 'react'

const Useeffect = () => {
    //one arrow function(call back func) and one array is must for useeffect
    const[count,setCount]=useState(0);
    //[] represents componentdidmount
    useEffect(() => {
      console.log("Mount======>>>")
    }, [])
    
    useEffect(() => {
      console.log("update=====>>>")

    }, [count])

    useEffect(()=>{
      return(
        console.log("unmount======>>>>>")
      )
    })
    const add=()=>{
        setCount(count+1);
    }
  return (
    <div>
       <h1>{count}</h1>
        <button onClick={add}>Update</button>
    </div>
  )
}

export default Useeffect


