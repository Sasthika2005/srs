import React from 'react'

const List = () => {
    //array is js code so write above return;
    const arr1=["a","b","c","d","e","f","g"]
  return (
    
    <div>
        <style>
        {`
             .head3{
             color:green;
             background-color:lightgreen;

             }
             .head4{
             color:violet;
             background-color:pink;

             }
             .head5{
             color:black;
             background-color:brown;

             }
        `}
    </style>
        <h1 className='head3'>Ordered list</h1>
        <ol type="A" className='head3'>
            <li>stud1</li>
            <li>stud2</li>
            <li>stud3</li>
            <li>stud4</li>
            <li>stud5</li>
            <li>stud6</li>
        </ol>
        <h1 className='head4'>Unordered List</h1>
        <ul className='head4'>
            <li>data1</li>
            <li>data2</li>
            <li>data3</li>
            <li>data4</li>
            <li>data5</li>
            <li>data6</li>
        </ul>
        <h1 className='head5'>Key values using map func</h1>
        <ol className='head5'>
            {
                //map the array values and sent to li
                //it is a js code so we use {}
                arr1.map((value,index)=>(
                    <li key={index}>{value}</li>
                ))
            }
        </ol>
    </div>
  )
}

export default List