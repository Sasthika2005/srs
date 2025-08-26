import React from 'react'
import Childpropscia from './Childpropscia'
import { useNavigate } from 'react-router-dom'

const Propscia = () => {
    const navigate=useNavigate();
        const handle=()=>{
            navigate("/Map");
        }
    var value1="sasthika"
    var value2="sasmitha"
  return (
    <div>propscia
        <button onClick={handle}></button>
    <Childpropscia docu1={value1} docu2={value2} />
    </div>
  )
}

export default Propscia