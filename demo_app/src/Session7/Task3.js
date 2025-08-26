import React from 'react'

const Task3 = (props) => {
  return (
    <div>
      <h7 style={{backgroundColor:"lightgrey"}}>{props.fname}{props.lname}</h7><br></br>
        <h7 style={{backgroundColor:"lightgrey"}}>{props.dob}</h7><br></br>
        <h7 style={{backgroundColor:"lightgrey"}}>{props.reg}</h7><br></br>
        <h7 style={{backgroundColor:"lightgrey"}}>{props.dept}</h7><br></br>
        <h7 style={{backgroundColor:"lightgrey"}}>{props.sec}</h7><br></br>
    </div>
  )
}

export default Task3