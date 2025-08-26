import React, { Component } from 'react'
import Task3 from './Task3'
import './Task2.css'
export class Task2 extends Component {
  state={fname:"",lname:"",reg:"",dob:"",dept:"",sec:""}
 
  handleUpdate=(e)=>{
    this.setState({fname:e.target.value})
    }
  handleUp=(e)=>{
  this.setState({lname:e.target.value})
 }
  handle=(e)=>{
   this.setState({dob:e.target.value})
   }
  Reg=(e)=>{
  this.setState({reg:e.target.value})
  }
  Dept=(e)=>{
   this.setState({dept:e.target.value})
   }
  Sec=(e)=>{
    this.setState({sec:e.target.value})
    }

  render() {
    return (
   
      <div className='demo'>
        <center>
            <form>
              <table>
            <h1 className='head'>REGISTRATION FORM📜</h1>
        <h3>FirstName: <input onChange={this.handleUpdate}></input></h3>
        <h3>LastName: <input onChange={this.handleUp}></input></h3>
        <h3>DOB: <input onChange={this.handle}></input></h3>
        <h3>RegNo: <input onChange={this.Reg}></input></h3>
        <h3>Department: <input onChange={this.Dept}></input></h3>
        <h3>Section: <input onChange={this.Sec}></input></h3>
       <Task3 fname={this.state.fname}lname={this.state.lname}dob={this.state.dob}reg={this.state.reg}dept={this.state.dept}sec={this.state.sec}/>
        </table>
        </form>
        </center>

      </div>
    )
  }
}

export default Task2