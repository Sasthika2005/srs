import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homeappa from './Homeappa'
import Homesis from './Homesis'

const Configurationapp = () => {
  return (
    <div>
         <BrowserRouter>
        <Routes>
           <Route path="/" element={<Homeappa/>}></Route>
           <Route path="/homesis" element={<Homesis/>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Configurationapp