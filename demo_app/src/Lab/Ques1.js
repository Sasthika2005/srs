// Question 1
// import React from 'react'

// const Ques1 = () => {
//   return (
       
//         <div style={styles.blog}>
//         <center>
//         <h1>Welcome to Our App!</h1>
//         <p>We're glad you're glad here.Explore and enjoy!</p>
//         <h5>Happy Reading<br></br>Your App Team</h5>
//         </center>

//         </div>
    
//   )
 
// }
// const styles={
//    blog:{
//          padding:"20px",
//         borderRadius:"8px",
//         boxShadow:"0 4px 8px",
//         backgroundColor:"lightgrey",
//         maxWidth:"600px",
//         textAlign:"center",
//         margin:"30px auto",
//    }
// }

// export default Ques1

// Question 2
// import React from 'react'

// const Ques1 = () => {
//   return (
//     <div>
//             <div style={{backgroundColor:"palevioletred",color:"black",padding:"100px"}}>
//              <center>
//              <h1>Welcome to Our Shop!</h1>
//              <p>We're glad you're glad here.Explore and enjoy!</p>
//              <h5>Happy Shopping!!<br></br>Your App Team</h5>
//              </center>
        
//              </div>
//              </div>
        
//   )
// }






// Question 4
// import React, { Component } from 'react'

// class Ques1 extends Component {

//   state ={likes:0,liked:false};

//    handlelike = () =>{
//         this.setState((prevState)=>({
//           //increase and decrease the count
//           likes: prevState.liked ? prevState.likes-1 : prevState.likes+1,
//           liked: !prevState.liked,
//           //toggle like into unlike and vice versa
          
//         }))
//    }
//   render() {
   
       
//     return (
//       <div>
//         {/* <h3>{this.state.likes}</h3> */}
//         <h3>Likes: {this.state.likes}</h3>
//         <button onClick={this.handlelike}>{this.state.liked ? 'Unlike' : 'Like'}</button>
//       </div>
//     )
//   }
// }

// export default Ques1

// Question 5
// import React, { Component } from 'react'

// class Ques1 extends Component {
//   state={islogin:false}

//     handleLogin = () =>{
//       this.setState((prevState)=>(
//         {
//         islogin: !prevState.islogin,
//         }
//       ));
//     };
//   render() {
    

//     return (
//       <div>
//         {this.state.islogin ? (
//           <div>
//             <h3>Welcome User!!</h3>
//             <button onClick={this.handleLogin}>Logout</button>
//             </div>
//         ) : (
//           <div>
//             <button onClick={this.handleLogin}>Login</button>
//             </div>
//         )
      
//       }
//       </div>
//     )
//   }
// }

// export default Ques1



