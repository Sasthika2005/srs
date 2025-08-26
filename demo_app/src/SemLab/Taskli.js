import React, { Component } from 'react'
import TaskIt from './TaskIt'

class Taskli extends Component {
  state={task:[
    {name:"TASK 1",completed:false},
    {name:"TASK 2",completed:true},
    {name:"TASK 3",completed:false}
  ]}
  render() {
    return (
      <div style={styles.blog}>
          {
            this.state.task.map((task,index)=>(
               <TaskIt key={index} name={task.name} status={task.completed}/>
            ))
          }
      </div>
    )
  }
}
const styles={
  blog:{
    padding:"20px",
    maxWidth:"600px",
    borderRadius:"8px",
    boxShadow:"0 4px 8px",
    margin:"30px auto"
  }
}

export default Taskli