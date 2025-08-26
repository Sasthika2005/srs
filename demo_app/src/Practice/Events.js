import React, { Component } from 'react'

class Events extends Component {
  state={num:0}
  handlechange=()=>{
    this.setState({num:this.state.num+1})
  }
  render() {
    return (
      <div>
        <center>
        <h1>Button</h1>
        <button onClick={this.handlechange}>Click</button>
        <h1>{this.state.num}</h1>
        </center>
      </div>
    )
  }
}

export default Events