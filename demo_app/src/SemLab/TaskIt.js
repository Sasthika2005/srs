import React from 'react'

const TaskIt = (props) => {
  return (
    <div>
      {/* <center> */}
    <div>
    <h1>{props.name}</h1>
    <p>{props.status ? "Completed" : "NotCompleted" }</p>
  </div>
    {/* </center> */}
    </div>
  )
}
const styles={
  blog:{
    padding:"20px",
    maxWidth:"600px",
    borderRadius:"8px",
    boxShadow:"0 4px 8px",
    margin:"0 auto"
  }
}
export default TaskIt