import React from 'react'
import ChildProps from './ChildProps'
import { useNavigate } from 'react-router-dom'

const ParentProps = () =>{
    const navigate=useNavigate();
    const handleChance = () =>{
        navigate("/Function");
    }
    var sothu="docu1"
    var sothu1="docu2"
    return(
        <div>
            <ol>
                <li>Data 1</li>
                <li>Data 2</li>
                <button onClick={handleChance}>Click</button>
            </ol>
            <ChildProps document={sothu} document1={sothu1}/>
        </div>
    )
}

export default ParentProps