import React, { useState } from 'react'
//1
const FormHandling = () => {
    //useState
    
    const[username,setusername]=useState("");
    const[phone,setpass]=useState("");
    const[email,setemail]=useState("");

    // state for error display
    const[usererror,setusererror]=useState(false);
    const[phoneerror,setpasserror]=useState(false);
    const[emailerror,setemailerror]=useState(false);

    //create separate func for display whatever we entered
    const handleuser = (e) =>{
        setusername(e.target.value);
    }
    const handlepass = (e) =>{
        setpass(e.target.value);
    }
    const handlemail= (e) =>{
        setemail(e.target.value);
    }

    //error function
    // const uservalid="/^[A-Za-z]+$/";
    const uservalid = /^[A-Za-z]+$/;
    const passvalid=/^\d{10}$/;
    const mailregex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/; 

    const handlesubmit = (e) =>{
        e.preventDefault();
        if(username==="" && phone==="" && email==="")
            alert("Input field does not empty");
        else if(!uservalid.test(username) || username.length<3){
                setusererror(!usererror);
        }
        else if(!passvalid.test(phone)||phone.length<10 || phone.length>10)
        {
            setpasserror(!phoneerror);
        }
        else if(!mailregex.test(email)){
           setemailerror(!emailerror);
        }
        
    }

  return (
    <div>
        <form>
            <center>
            <label>Username: </label>
            <input onChange={handleuser}></input><br></br>
            {usererror && <p>Username contains atleast 3 characters and contains letters only</p>}
            <label>Phone No: </label>
            <input onChange={handlepass}></input><br></br>
            {phoneerror && <p>Phooneno contains 10 characters and digits</p>}
            <label>Email: </label>
            <input onChange={handlemail}></input><br></br>
            {emailerror && <p>Email should be in a given format</p>}

            <button onClick={handlesubmit}>Login</button>
          </center>
        </form>
    </div>
  )
}

export default FormHandling

// 2

// const FormHandling = () => {
//     const[usernamee,setusernamee]=useState("");
//     const[email,setemail]=useState("");
//     const[exp,setexp]=useState("");

//     const[useerror,setuseerror]=useState(false);
//     const[emailerror,setemailerror]=useState(false);
//     const[experror,setexperror]=useState(false);
    
//     const handleuser = (eb) =>{
//         setusernamee(eb.target.value);
//     }
//     const handlemail = (eb) =>{
//         setemail(eb.target.value);
//     }
//     const handlexp = (eb) =>{
//         setexp(eb.target.value);
//     }
//     const uservalid = /^[A-Za-z]+$/;
//     const mailregex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
//     const handlesubmit = (e)=>{
//         e.preventDefault();
//         if(usernamee==="" && email==="" && exp===""){
//             alert("Input field should not be empty");
//         }
//         else if(!uservalid.test(usernamee) ||usernamee.length<3){
//              setuseerror(!useerror);
//         }
//         else if(!mailregex.test(email)){
//             setemailerror(!emailerror);
//         }
//         else if(exp<0|| exp>30){
//             setexperror(!experror);
//         }

//     }

//   return (
//     <div>
//         <form>
//             <label>Username</label>
//             <input onChange={handleuser}></input><br></br>
//             {useerror && <p>user con inly len 3 and let</p>}
//             <label>Email</label>
//             <input onChange={handlemail}></input><br></br>
//             {emailerror && <p>email should be in format</p>}

//             <label>Experience</label>
//             <input onChange={handlexp}></input><br></br>
//             {experror && <p>should be positive</p>}
            
//             <button onClick={handlesubmit}>Submit</button>
//         </form>
//     </div>
//   )
// }
// export default FormHandling

// 3
// const FormHandling = () => {
//     const[usernamee,setusernamee]=useState("");
//     const[pass,setpass]=useState("");
//     const[age,setage]=useState("");

//     const[useerror,setuseerror]=useState(false);
//     const[passerror,setpasserror]=useState(false);
//     const[ageerror,setageerror]=useState(false);
    
//     const handleuser = (eb) =>{
//         setusernamee(eb.target.value);
//     }
//     const handlemail = (eb) =>{
//         setpass(eb.target.value);
//     }
//     const handlage = (eb) =>{
//         setage(eb.target.value);
//     }
//     const uservalid = /^[a-z]{5}$/;
//     const passvalid=/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    
//     const handlesubmit = (e)=>{
//         e.preventDefault();
//         if(usernamee==="" && pass==="" && age===""){
//             alert("Input field should not be empty");
//         }
//         else if(!uservalid.test(usernamee) ||usernamee.length<3){
//              setuseerror(!useerror);
//         }
//         else if(!passvalid.test(pass)){
//             setpasserror(!passerror);
//         }
//         else if(age<20|| age>40){
//             setageerror(!ageerror);
//         }

//     }

//   return (
//     <div>
//         <form>
//             <label>Username</label>
//             <input onChange={handleuser}></input><br></br>
//             {useerror && <p>user con inly len 3 and let</p>}
//             <label>Email</label>
//             <input onChange={handlemail}></input><br></br>
//             {passerror && <p>pass should be in format</p>}

//             <label>Experience</label>
//             <input onChange={handlage}></input><br></br>
//             {ageerror && <p>should be positive</p>}
            
//             <button onClick={handlesubmit}>Submit</button>
//         </form>
//     </div>
//   )
// }
// export default FormHandling

// export default FormHandling


