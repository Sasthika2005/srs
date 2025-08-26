import React from 'react'

const MapParent = (props) => {
  return (
    <div>
         <ol>
            {
            props.document.map((value,index) =>(
               <li key={index}>{value}</li>
            ))
        }
        </ol>
    </div>
  )
}

export default MapParent