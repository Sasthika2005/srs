// import React, { useState } from 'react'
// import axios from 'axios'
// const Sem = () => {
//   const[Employee,setEmployee]=useState([]);
//   const[Employeeid,setEmployeeid]=useState(' ');
//   const[EmployeeName,setEmployeeName]=useState(' ');

//   const handleget=()=>{
//      axios.get('https://jsonplaceholder.typicode.com/users')
//      .then((res)=>{
//         setEmployee(res.data);
//      })
//   }
//   const handleput=()=>{
//     const condata={
//       name:setEmployeeName
//     }
//     axios.put(`https://jsonplaceholder.typicode.com/users/${Employeeid}`,condata)
//     .then(()=>{
//       setEmployee(prev=>prev.emp.map(emp=>emp.id===parseInt(Employeeid)? {...emp,name:EmployeeName} : emp))
//       setEmployeeid('');
//       setEmployeeName('');
//     })
//   }
//   const handledelete=()=>{
//       axios.delete(`https://jsonplaceholder.typicode.com/users/${Employeeid}`)
//       .then(()=>{
//         setEmployee(prev=>prev.filter(emp=>emp.id!==parseInt(Employeeid)))
//         setEmployeeid('');
//       })
//   }
//   const input1=(e)=>{
//      setEmployeeid(e.target.value);
//   }
//   const input2=(e)=>{
//       setEmployeeName(e.target.value);
//   }
//   return (
//     <div>
//       <button onClick={handleget}>FETCH</button>
//       <input onChange={input1}></input>
//       <input onChange={input2}></input>
//       <button onClick={handleput}>PUT</button>
//       <button onClick={handledelete}>DELETE</button>
//       <ul>
//         {
//           Employee.map((con)=>(
//             <li key={con.id}>{con.name}</li>
//           ))
//         }
//       </ul>
//     </div>
//   )
// }

// export default Sem
import React, { useState } from 'react'
import axios from 'axios'

const Sem = () => {
  const[contact,setcontact]=useState([]);
  const[newcontact,setnewcontact]=useState(' ');
  
  const handleget=()=>{
     axios.get('https://jsonplaceholder.typicode.com/users')
     .then((res)=>{
      setcontact(res.data);
     })
  }
  const handlepost=()=>{
   const condata={
    name:newcontact
   }
   axios.post(`https://jsonplaceholder.typicode.com/users/`,condata)
   .then((res)=>{
    setcontact([...contact,res.data]);
    setnewcontact('');
   })
  }
  const input1=(e)=>{
    setnewcontact(e.target.value);
  }
  return (
    <div>
       <button onClick={handleget}>FETCH</button>
       <input onChange={input1}></input>
       <button onClick={handlepost}></button>
       <ul>{
        contact.map((con)=>(
          <li key={con.id}>{con.name}</li>
        ))
        }
       </ul>
    </div>
  )
}

export default Sem