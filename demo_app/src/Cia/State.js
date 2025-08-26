import React , {Component} from 'react'

class State extends Component{
    state={frst:"",sec:""}
    
    handlech1=(q)=>{
        this.setState({frst:q.target.value})
    }
    handlech2=(e)=>{
        this.setState({sec:e.target.value})
    }
    render(){
    
        const arr=["data1","data2","data3"]
        return(
            <div>
               <center>
                    <form>
                        <h1>Firstname:     <input type="text"onChange={this.handlech1}></input></h1>
                        <h2>Lastname:       <input type="text" onChange={this.handlech2}></input></h2>
                        <h4>{this.state.frst}</h4>
                        <h4>{this.state.sec}</h4>
                    </form>
               </center>
                        <ol type="A">
                            <li>data1</li>
                            <li>data2</li>
                        </ol>
                        <ol>{
             arr.map((value,index)=>(
                    <li key={index}>{value}</li>
             ))
            }</ol>
               
            </div>
        )
    }
}
export default State