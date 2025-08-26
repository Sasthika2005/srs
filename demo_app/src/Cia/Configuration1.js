import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ParentProps from './ParentProps'
import Function from './Function'

const Configuration1 = () => {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<ParentProps/>}></Route>
            <Route path="/Function" element={<Function/>}></Route>
            
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Configuration1