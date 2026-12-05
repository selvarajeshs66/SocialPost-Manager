//props
// import React from "react";

// const child=(x)=>{
//     return(
//         <div>
//             <h1>helo guys</h1>
//             <h1>good{x.data}</h1>
//         </div>
//     )
// }
// export default child


//passing arrays as props

// import React from "react";
// const Child =(x)=>{
//     return(
//         <div>
//             <h1>i am chintu</h1>
//             <h1>i am{x.data[0]}</h1>
//             <h1>i am{x.data[1]}</h1>
//             <h1>i am{x.data[2]}</h1>
//         </div>
//     )
// }
// export default Child


//passing object as props

// import React from "react";


// const  Child=(x)=>{
//     return(
//        <>
//         <h1>i am child</h1>
//         <h1>i am{x.data.names}</h1>
//         <h1>i am{x.data.age}</h1>
//         <h1>i am{x.data.city}</h1>
//        </>
//     )
// }
// export default Child


//passing array and object as props


// const Child=(x)=>{
//     return(
//         <>
//        <h1>my self{x.data.name}</h1>
//        <h1> ia love{x.data.desserts[1]}</h1>
//        <h1> iam from {x.data.city}</h1>
//         </>
//     )
// }
// export default Child


// passing multiple objects in the form of props as arrays

// import React from "react";


// const Child=(x)=>{
//     return(
//         <>
//        <h1>my self{x.data[0].id}</h1>
//        <h1> ia love{x.data[1].course}</h1>
      
//         </>
//     )
// }
// export default Child


// //passing image as props by using absolute path

// import React from "react";

// const Child=(x)=>{
//     return(
//        <>
//         <h1>i am child</h1>
//         <img src={x.pic} alt="" height={250} width={250}/>
//        </>
//     )
// }
// export default Child

//passing image as props by using relative path path

// import React from "react";

// const Child=(x)=>{
//     return(
//        <>
//         <h1>i am child</h1>
//         <img src={x.pic} alt="" height={250} width={250}/>
//        </>
//     )
// }
// export default Child

//passing json object as props

// import React from "react";


// const Child=(x)=>{
//     return(
//         <>
//         <h1>i am{x.data[1].name}</h1>
//         </>
//     )
// }
// export default Child


// //passing values as props in cbc
// import React, { Component } from 'react'

//  class child extends Component {
//   render() {
//     return (
//       <div>
//         <h1>iam child</h1>
//         <h1>good night{this.props.data}</h1>
        
//       </div>
//     )
//   }
// }
// export default child


// //passing values as props in cbc
// import React, { Component } from 'react'

//  class Child extends Component {
//   render() {
//     return (
//       <div>
//         <h1>iam child</h1>
//         <h1>my name is {this .props.data[0]}</h1>
//         <h1>my name is {this .props.data[1]}</h1>
//         <h1>my name is {this .props.data[2]}</h1>
        
//       </div>
//     )
//   }
// }
// export default Child



//passing image asprops in cbc



// import React, { Component } from 'react'

//  class Child extends Component {
//   render() {
//     return (
//       <div>
//         <img src={this.props.pics} alt="" />
//       </div>
//     )
//   }
// }
// export default Child


///passing json as prop sin cbc

// import React, { Component } from 'react'

//  class Child extends Component {
//   render() {
//     return (
//       <div>
//         <h1>i am {this .props.data[0].name}</h1>
//         <h1>i am  from{this .props.data[0].city}</h1>
//         <h1>i am {this .props.data[1].name}</h1>
        
//       </div>
//     )
//   }
// }
// export default Child


// import React, { Component } from 'react'

//  class Child extends Component {
//     constructor(){
//         super();
//         console.log("i am constructer method")
//     }
//     componentDidMount(){
//         console.log(" iam component did mount ")
//     }
//     componentDidUpdate(){
//         console.log("i am componentdid update")
//     }
//     componentWillUnmount(){
//         console.log("i am componentwillmount")
//     }
//   render() {
//     return (
//       <div>
//         <h1> count:{this.props.data.state}</h1>
//         <button onClick={()=>{this.props.data.setstate(this.props.data.state+1)}}>update</button>
//       </div>
//     )
//   }
// }

// export default Child




// import React,{useEffect} from 'react'

// const Child = (a) => {
//   //!constructer method
//   useEffect(()=>{
//     console.log("i am constructer")},[])
  
//   //!render
//    //!constructer method
//   useEffect(()=>{
//     console.log("i am render")},[]
//   )
//    //!component didmount
//   useEffect(()=>{
//     console.log("i am component didmount")},[]
//   )
//    //!component didupdate
//   useEffect(()=>{
//     console.log("i am component didupdate")},[]
//   )
//    //!component willmount
//   useEffect(()=>{
//     console.log("i am component willmount")},[]
//   )
//   return (
//     <div>
//       <h1>count:{a.data.state}</h1>
//       <button onClick={()=>{a.data.setstate(a.data.state+1)}}>update</button>
      
//     </div>
//   )
// }

// export default Child


// import React from 'react'

// const Child = (x) => {
//   return (
//     <div>
//       <h1>{x.data} {x.sum}</h1>
//       <h1>{x.data} {x.sum}</h1>
//       <h1>{x.data} {x.sum}</h1>
//     </div>
//   )
// }

// export default Child



// import './child.css'
// import propTypes from 'prop-types'

//  function Child(props){
//  if(props.login==true){
//    return(
//     <div className="card">
//       <h1>usename:{props.username}</h1>
//       <h1>password:{props.password}</h1>
//       <h1>city:{props.city}</h1>
//       <h1>age:{props.age}</h1>
      
      
//     </div>
//   )
//  }
//  else{
//   return(
//     <>
//   <h1>login failed</h1>
//   </>
//   )
  

// }
//  }
// Child.propTypes={
//   username:propTypes.string,
//   password:propTypes.string,
//   login:propTypes.bool





// }


// export default Child

//!dynamic rendering 

function Child(props){
 
  return(
  <div className="card">
      <h1>username:{props.name}</h1>
      <h1>password:{props.password}</h1>
      <h1>city:{props.city}</h1>
      <h1>age:{props.age}</h1>
    </div>
  )
}
export default Child