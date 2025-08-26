import React from 'react'
import MapParent from './MapParent'

const Map = () => {
    
    const arr=["data1","data2","data3","data4"]
  return (
    <div>
       <MapParent document={arr}/>
    </div>
  )
}

export default Map