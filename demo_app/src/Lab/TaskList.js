// import React, { Component } from 'react'
// import TaskItem from './TaskItem'

// class TaskList extends Component {
//     state={tasks:[
//                  {name: 'Task 1',completed: true},
//                  {name: 'Task 2',completed: false},
//                  {name: 'Task 3',completed: true},
//                  {name: 'Task 4',completed: false},
//                  ]}
//   render() {
//     return (
        
//       <div style={styles.taskList}>
//          {this.state.tasks.map((task,index)=>(
//             <TaskItem key={index} name={task.name} completed={task.completed}/>
//          ))}
//       </div>

//     )
//   }
// }

// 1
//   const styles = {
//     todoList: {
//       maxWidth: '500px',
//       margin: '0 auto',
//       padding: '20px',
//       backgroundColor: '#fafafa',
//       borderRadius: '8px',
//       boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
//     },
//   };

//2
// const styles = {
//     taskList: {
//       padding: '20px',
//       maxWidth: '500px',
//       margin: '0 auto',
//       border: '1px solid #ddd',
//       borderRadius: '8px',
//       backgroundColor: '#f9f9f9',
//     },
   
//   };

//3
// const styles = {
//     taskList: {
//       padding: '20px',
//       maxWidth: '600px',
//       margin: '0 auto',
//       backgroundColor: '#f4f7fc',
//       borderRadius: '10px',
//       boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
//     },
//   };

// export default TaskList

import React, { Component } from 'react'
import TaskItem from './TaskItem'

export class TaskList extends Component {
  state={tasks:[
    {name:"TASK1",completed:"true"},
    {name:"TASK2",completed:"false"},
    {name:"TASK3",completed:"true"},
  ]}
  render() {
    return (
      <div style={styles.task}>
         {
          this.state.tasks.map((task,index)=>(
            <TaskItem key={index} name={task.name} completed={task.completed}/>
          ))
          }
         
           
      </div>
    )
  }
}
const styles={
  task:{
    padding:"20px",
    maxWidth:"600px",
    borderRadius:"8px",
    borderShadow:"0 4px 8px",
    backgroundColor:"lightgrey",
    margin:"30px auto",
  }
}

export default TaskList