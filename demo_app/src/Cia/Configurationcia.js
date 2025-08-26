import React from 'react'
import {Routes,Route,BrowserRouter} from 'react-router-dom'
import State from './State'
import Map from './Map'
import Propscia from './Propscia'
const Configurationcia = () => {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Propscia/>}></Route>
            <Route path="Map" element={<Map/>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Configurationcia