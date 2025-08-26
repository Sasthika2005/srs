import axios from 'axios';
import React, { useState } from 'react'

const Api = () => {
    const[contact,setcontacts]=useState([]);
    const[error,seterror]=useState('');
    const[newcon,setnewcon]=useState('');

    //fetch contacts from api
    const handlegetapi=()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((res)=>{
            console.log("Fetched inputs...",res.data);
            setcontacts(res.data);
        })
        .catch((err)=> {
            console.log("error in fetch contacts",err);
            seterror("failed to fetch contact",err);
        })
    }

    const handleaddcontact = () =>{
        if(!newcon){
            seterror("please enter a contact name");
            return;
        }
        
        const contactdata={
            name:newcon
        };
    

    //update
    axios.post("https://jsonplaceholder.typicode.com/users",contactdata)
    .then((res)=>{
        console.log("Added contact",res.data);
        setcontacts([...contact,res.data]);
        setnewcon('');
        seterror('');
    })
    .catch((err)=>{
        console.log("Error in adding contact",err);
        seterror('');
    })
    }



  return (
    <div>
      <h1>Contact Manager</h1>
      {/* create button */}
      <button onClick={handlegetapi}>Fetch Contact</button>

      {/* updation  */}
      <div>
        <input type="text" placeholder="Enter new contact name" value={newcon} onChange={(e)=>setnewcon(e.target.value)}/>
        
        {/* update */}
        <button onClick={handleaddcontact}>Add Contact</button>
      </div>

      {/* error */}
      {error && <p>{error}</p>}

      <ul>
        {contact.map((contact)=>(
            <li key={contact.id}>{contact.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default Api