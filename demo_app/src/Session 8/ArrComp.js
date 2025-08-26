import React from 'react'
import ListComp from './ListComp'

const ArrComp = () => {
    const arr0=[1,2,3,4,5]
    const arr1=["Welcome ","To ","Skcet "]
  return (
    <div>
        <ListComp document ={arr0} document1={arr1}/>
    </div>
  )
}

export default ArrComp