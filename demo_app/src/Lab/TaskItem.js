// import React from 'react'

// const TaskItem = (props) => {

//   return (
//     <div>
//         <h1>{props.name}</h1>
//         <p>{props.completed ? 'Completed' : 'NotCompleted' }</p>
//     </div>
//   )
// }
// const styles ={
//     taskItem: {
//         padding: '10px',
//         borderBottom: '1px solid #ccc',
//         marginBottom: '10px',
//         backgroundColor: '#fff',
//         borderRadius: '4px',
//       },
//       status: {
//         color: 'gray',
//         fontStyle: 'italic',
//       }
// }

// export default TaskItem
import React from 'react'

const TaskItem = (props) => {
  return (
    <div >
      <h2 style={styles.task}>{props.name}</h2>
      <p>completed status: {props.completed}</p>
    </div>
  )
}
const styles={
  task:{
    padding:"20px",
    maxWidth:"600px",
    borderRadius:"8px",
    borderShadow:"0 4px 8px",
    backgroundColor:"white",
    margin:"30px auto",
    borderBottom:"1px solid black",
  }
}

export default TaskItem