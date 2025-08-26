import React, { useState } from 'react'


const ErrorHandling = () => {
    const mailregex ="^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$"
    const [username,setusername]  = useState("")
    const[password,setpassword] =  useState("")
    const[email,setemail] = useState("")
    
    //state is used as booleanvalue here
    const[usererror,setusererror] =useState(false)
    const[passerror,setpasserror] = useState(false)
    const[emailerror,setemailerror] = useState(false)

    const handleuser =(e)=>{
          setusername(e.target.value)
    }
    const handlepass =(e)=>{
         setpassword(e.target.value)
    }
    const handlemail =(e)=>{
           setemail(e.target.value)
    }
    const handlesubmit =(e)=>{
      //usename->statename
      //localhost/? ->extra rendering
      e.preventDefault();//it stops extra rendering

        if(username === "" && password=== "" && email===""){
           alert("Input Fields cannot be empty")
        }
        else if(username.length < 6)
        {
           setusererror(!usererror)
        }
        else if(password.length < 9)
        {
            setpasserror(!passerror)
        }
        else if(email.test(mailregex)){
            setemailerror(!emailerror)
        }

    }
  return (
    <div>
        <center>
        <h1>Error Handling</h1>
        <form>
            <label>Username :</label>
            <input onChange={handleuser}></input><br></br>
            {usererror && <p>Username atleast 6 characters</p> }
            <label>Password :</label>
            <input onChange={handlepass}></input><br></br>
            {passerror && <p>Password contains atleast 9 characters</p>}
            <label>Email :</label>
            <input onChange={handlemail}></input><br></br>
             {emailerror && <p>Invalid Email</p>}
            <button onClick={handlesubmit}>Login</button>
        </form>
        </center>
    </div>
  )
}

export default ErrorHandling