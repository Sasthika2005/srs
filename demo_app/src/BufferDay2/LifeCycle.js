import React, { Component } from 'react'

class LifeCycle extends Component {
    //javascript code
    //popup message
    state={count:0}
    
    componentDidMount(){
        // alert("WELCOME TO SKCET!!!")
                 console.log("componentdidmount======>>>>")
    }

    componentDidUpdate(){
        console.log("componentdidUpdate======>>>>")
    }
    componentWillUnmount(){
      console.log("componentWillUnmount====>>>>>")
    }
   
 handleChange = () =>{
    this.setState({num:this.state.num+1})
 }

  render() {
    return (
      <div>
       <button onClick={this.handleChange}>update</button>
      </div>
    )
  }
}

export default LifeCycle