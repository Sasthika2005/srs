import React from 'react'

const ListComp = (props) => {
  return (
    <div> <h1 style={{color:"blue",textAlign:"center",backgroundColor:"aqua"}}>Order List Using Props</h1>
    
        <ol type="a">
        {
            // <div style={{backgroundColor:"pink"}}>
           props.document.map((val,ind)=>(
                <li key={ind}>{val}</li>
            ))
            // </div>
        }
    </ol>

    <h1 style={{backgroundColor:"lightgreen",textAlign:"center"}}>Unordered List Using Props</h1>
    <ul>
        {
            props.document1.map((val1,ind1)=>(
                <li key={ind1}>{val1}</li>
            ))
        }
    </ul>

    </div>
  )
}

export default ListComp