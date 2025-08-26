import React from 'react'
import axios from 'axios'
const DummyApi = () => {
    const handleget = () =>{
        console.log("clicked======>>")
        try{
            console.log("try===========?????")
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(res=>{
            console.log("response====>>>",res)
        })
    }
    catch(err) {
    console.log("errr=======>>>",err)
    }
    }
  return (
    <div>
        <h1>
            WELCOME TO API HANDLING!!!
        </h1>
        <button onClick={handleget}>Click</button>
    </div>
  )
}

export default DummyApi


