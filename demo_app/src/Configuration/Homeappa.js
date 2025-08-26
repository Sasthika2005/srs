import React from 'react'
import { useNavigate } from 'react-router-dom';

const Homeappa = () => {
    const navigate=useNavigate();
    const handleclick=()=>{
        navigate('/homesis');
    }
  return (
    <div>
        <button onClick={handleclick}>SUBMIT</button>
    </div>
  )
}

export default Homeappa