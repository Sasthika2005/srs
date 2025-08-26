import React, { Component } from 'react'

class Count extends Component {
    state={num:0}
    handleChange=()=>{
        this.setState({num:this.state.num+1})
    }
  render() {
    return (
      <div><h1>Count</h1><br></br>
      <button onClick={this.handleChange}>Click</button>
           <h1>Value:{this.state.num}</h1>
      </div>
    )
  }
}

export default Count