import React, { useContext, useState } from 'react'
//usecontext declaration
//stored in a variable
//wheneever we call context that means calla a usecontext
let context=React.createContext(null);
//below function is aarrow function

const Bprops = () => {
    const[name,setname]=useState("IT-C");
  return (
    <div>
        
        <context.Provider value={name}>
        <h1>THIS IS MY PARENT COMPONENT</h1>
        {/* <p>{name}</p> */}
        <Child1/>
        </context.Provider>
    </div>
  )
}
//we can declare by use const props(arrow func) or also by using arrow function
function Child1(){
    return(
        <>
           <h1>THIS IS CHILD ONE COMP</h1>
           {/* <p>{name}</p> */}
           <Child2/>
        </>
    )
}
function Child2(){
    return(
        <>
        <h1>THIS IS CHILD TWO COMP</h1>
        {/* <p>{name}</p> */}
        <Child3/>
        </>
    )
}
function Child3(){
    const name=useContext(context)
    return(
        <>
        <h1>THIS IS CHILD THREE COMP</h1>
        <p>{name}</p>
        </>
    )
}
export default Bprops
