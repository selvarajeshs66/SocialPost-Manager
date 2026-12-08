

// import React from "react";

// const App=()=>{
//     return(
//         <>
//         <h1>ia am rajesh</h1>
//         <h1>i am 21 yrs old</h1>
//         <h1>i am a software devoleper</h1>
//         </>
//     )
// }
// export default App


//creating and linking an cbc component


// import react,{Component, }from 'react'
// class App extends Component{
//     render(){
//         return(
//             <>
//             <h1>hello guys good night</h1>
//             <h1>hi guys</h1>
//             </>
//         )
//     }
// }
// export default App




// import React from "react";
// import Header from "./header";
// import Footer from "./footer";
// import Navbar from "./navbar";
// const App=()=>{
//     return(
//         <>
//         <h1>i am app.jsx</h1>
//         <h1> iam app component</h1>
//         <h1>this  is header</h1>
//         <hr />
//         <Header/>
//         <Navbar/>
//         <Footer/>

//         </>
//     )
// }
// export default App

// import React from "react";
// import child from "./child";

// const App=()=>{
//     return(
//         <div>
//             <h1> i am App</h1>
//         <child/>
            
//         </div>
//     )
// }


//passing arrays as props

// import React from "react";
// import Child from "./child";
 

// const App=()=>{
//     return(
//         <>
//           <h1>ia am app</h1>
//         <Child data={["ragu","raju","ramu","rangu"]}/>
//         </>
      
//     )
// }

// export default App

// pasing object as props

// import React from "react";
// import Child from "./child";

// const App=()=>{
//     return(
//        <>
//         <h1> i am app</h1>
//         <Child data={{name:"rajesh",age:24,city:"chennai"}}/>
//        </>
//     )

// }
// export default App

// passing array and oject as props

// import React from "react";
// import Child from "./child";

// const App=()=>{
//     let person={name:"chintu",age:23,city:"chennai",food:"biriyani",desserts:["juice","sweets"]}
//     return(
//         <>
//         <h1>i am app</h1>
//         <Child data={person}/>
//         </>
//     )
// }
// export default App


//passing multiple objects in the form of arrays as props


// import React from "react";
// import Child from "./child";

// const App=()=>{
//     return(
//        <div>
//         <h1>i am rajesh</h1>
//         <Child data={[{id:1,course:"css"},{id:2,course:"js"}]}/>
//        </div>
//     )
// }
// export default App


// //passing image as props by using absolute path
// import React from "react";
// import Child from "./child";

// const App=()=>{
//     return(
//         <>
//         <h1>hi guys</h1>
//         <Child data=""/>
//         </>
//     )
// }
// export default App



//passing image as props by using relative path
// import React from "react";
// import Child from "./child";
// import download from "../public/sasint-father-1822528.jpg"

// const App=()=>{
//     return(
//         <>
//         <h1>hi guys</h1>
//         <Child pic={download}/>
//         </>
//     )
// }
// export default App



//passing json object as props


// import React from "react";
// import Child from"./child";
// import json from"./users.json";


// const App=()=>{
//     return(
//         <>
//         <h1>hello</h1>
//         <Child data={json}/>

//         </>
//     )
// }
// export default App


//passing values as props in cbc

// import React, { Component } from 'react'
// import child from "./child"


//  class App extends Component {
//   render() {
//     return (
//       <div>
//         <h1>i am app</h1>
//         <child data="night bye bye"/>
//       </div>
//     )
//   }
// }
// export default App


//passing arrays as props in cbc

// import React, { Component } from 'react'
// import Child from "./Child"


//  class App extends Component {
//   render() {
//     return (
//       <div>
//         <h1>i am app</h1>
//         <Child  data={["raja","rani","ragu"]}/>
//       </div>
//     )
//   }
// }
// export default App

//passing image asprops in cbc

// import React, { Component } from 'react'
// import Child from "./Child"

//  class App extends Component {
//   render() {
//     return (
//       <div>
//       <Child pics="https://i.pinimg.com/736x/fc/cf/95/fccf958b8927622972c6621fbacb3f2a.jpg"/>
        
        
//       </div>
//     )
//   }
// }
// export default App


//passing json as prop sin cbc
// import React, { Component } from 'react'
// import Child from "./Child"
// import obj from "./users.json"

//  class App extends Component {
//   render() {
//     return (
//       <div>
//         <h1>i am app</h1>
//         <Child data={obj}/>
        
//       </div>
//     )
//   }
// }
// export default  App

//props drilling
// import React from "react"
// import Father from "./father"
// let App=()=>{
//   return(
//     <>
//     <h1>ia m app</h1>
//     <Father data="night"/>

//     </>
//   )
// }
// export default App




//usestate hook

// import React from 'react'
// import React,{useState} from 'react'

// const App = () => {
//   let[state,setstate]=useState("raja")
//   return (
//     <div>
//     <h1>i am app</h1>
//     <h1>name:{state}</h1>
//     <button onClick={()=>{setstate("tejus")}}>update</button>

      
//     </div>
//   )
// }

// export default App


// import React,{useState} from 'react'

// const App = () => {
//   let[state,setstate]=useState("chintu")
//   let val=()=>{setstate("bujji")}
//   return (
//     <div>
//       <h1>i am app</h1>
//       <h1>name:{state}</h1>
//       <button onClick={val}>clickme</button>
//     </div>
//   )
// }

// export default App


//updating both values by using states


// import React, { useState } from 'react'

// const App = () => {
//   let[state,setstate]=useState("dinga")
//   let name=()=>{setstate("minnu")}
//   let goback=()=>{setstate("dinga")}
//   return (
//     <div>
//       <h1>i a,m app</h1>
//       <h1>name:{state}</h1>
//       <button onClick={name}>update</button>
//       <button onClick={goback}>goback</button>
  
//     </div>
//   )
// }

// export default App


//updating an object by using states

// import React, { useState } from 'react'

// const App = () => {
//   let[state,setstate]=useState({name:"rajesh",age:24,city:"chennai"})
//   return (
//     <div>
//       <h1>iam app</h1>
//       <h1>i am {state.name}</h1>
//       <h1>i am  {state.age}yrs old</h1>
//       <h1>i am  from{state.city}</h1>
//       <button onClick={()=>setstate({name:"selva",age:20,city:"kanyakumari"})}>update</button>
      
      
//     </div>
//   )
// }

// export default App



// import React, { useState } from 'react'

// const App = () => {
//   let[state,setstate]=useState({name:"rajesh",age:24,city:"chennai"})
//   let val=()=>{setstate({name:"selva",age:20,city:"kanyakumari"})}
//   return (
//     <div>
//       <h1>iam app</h1>
//       <h1>i am {state.name}</h1>
//       <h1>i am  {state.age}yrs old</h1>
//       <h1>i am  from{state.city}</h1>
//       <button onClick={val}>update</button>
      
      
//     </div>
//   )
// }

// export default App




//updating two objects by using by usindg states


// import React, { useState } from 'react'

// const App = () => {
//   let[state,setState]=useState({name:"chinnu",age:3,city:"ap"})
//   return (
//     <div>
//       <h1>i am  app</h1>
//       <h1>i am{state.name}</h1>
//       <h1>i am{state.age}</h1>
//       <h1>i am{state.city}</h1>
//       <button onClick={()=>{setState({name:"ragu",age:5,city:"kochi"})}}>update</button>
//       <button onClick={()=>{setState({name:"chinnu",age:3,city:"ap"})}}>back</button>
      
//     </div>
//   )
// }

// export default App



//upadating count by using stsates in FBC
// import React,{useState} from 'react'

// const App = () => {
//   let[count,setCount]=useState(0)
//   return (
//     <div>
//       <h1>i am app</h1>
//       <h1>count:{count}</h1>
//       <button onClick={()=>{setCount(count+5)}}>update</button>
      
//     </div>
//   )
// }

// export default App



// using states in CBC




// import React, { Component } from 'react'

// class App extends Component {
//   state={name:"raju",age:20,city:"up"}
//   render() {
//     return (
//       <div>
//         <h1>i am App</h1>
//         <h1>my name is {this.state.name}</h1>
//         <h1>i am {this.state.age}</h1>
//         <h1>i am from{this.state.city}</h1>
//         <button onClick={()=>{this.setState({name:"appu",age:34,city:"ap"})}}>update</button>
        
//       </div>
//     )
//   }
// }
// export default App



//count by using cbc


// import React, { Component } from 'react'

// export default class App extends Component {
//   state={count:0}
//   render() {
//     return (
//       <div>
//         <h1>i am app</h1>
//         <h1>count:{this.state.count}</h1>
//         <button onClick={()=>this.setState({count:this.statecount.count+3})}>update</button>
        
//       </div>
//     )
//   }
// }


//printing the data on the u.i and storing inside the console

// import React, {useState}from 'react'

// const App = () => {
//   let[name,setname]=useState()
//   let[sal,setsal]=useState()
//   let[city,setcity]=useState()


//   let handlesubmit=(e)=>{
//     e.preventDefault();
//     console.log({Name:name,Sal:sal,City:city})
//   }


//   return (
//     <div>
//       <form action="">
//         <label htmlFor="">enter your name</label>
//         <input type="text" value={name} onChange={(e)=>{setname(e.target.value)}}/><br /><br />
//         <label htmlFor="">enter your salary</label>
//         <input type="number"value={sal} onChange={(e)=>{setsal(e.target.value)}}/><br /><br />
//         <label htmlFor="">enter your city</label>
//         <input type="text" value={city} onChange={(e)=>{setcity(e.target.value)}}/><br/><br/>

//         <button onClick={handlesubmit}>submit</button>
//         <h1>{name}</h1>
//         <h1>{sal}</h1>
//         <h1>{city}</h1>
      
//       </form>
      
//     </div>
//   )
// }

// export default App


//creating a calculater by using usestatehook(controlform)
// import React ,{useState}from 'react'

// const App = () => {

//   let[num1,setnum1]=useState()
//   let[num2,setnum2]=useState()

//   let[res,setres]=useState(0)

//   let val1=(e)=>{
//     setnum1(e.target.value)
//   }
//    let val2=(e)=>{
//     setnum2(e.target.value)
//    }
   

   


//    let addition=(e)=>{
//     e.preventDefault()
//     let a=num1
//     let b=num2
//     setres(parseint(a)+parseint(b))
//    }
//    let multiplication=(e)=>{
//     e.preventDefault()
//     let a=num1
//     let b=num2
//     setres(a*b)
//    }
//    let division=(e)=>{
//     e.preventDefault()
//     let a=num1
//     let b=num2
//     setres(a/b)
//    }
//    let subtraction=(e)=>{
//     e.preventDefault()
//     let a=num1
//     let b=num2
//     setres(a-b)
//    }
//   return (
//     <div>
//     <form action="">
//       <label htmlFor="">enter num1</label>
//       <input type="number" value={num1} onChange={val1}/><br /><br />
//       <label htmlFor="">enter num2</label>
//       <input type="number"value={num2} onChange={val2} /><br /><br />
//       <button onClick={addition}>ADD</button>
//       <button onClick={multiplication}>MUL</button>
//       <button onClick={subtraction}>SUB</button>
//       <button onClick={division}>DIV</button>

//       <h1 >RESULT: {res}</h1>

//     </form>

      
//     </div>
//   )
// }

// export default App



//creating a calculater by using useref and uncontroled forms



// import React,{useRef,useState} from 'react'

// const App = () => {
//   let num1=useRef()
//   let num2=useRef()
//   let[res,setres]=useState(0)

//   let addition=(e)=>{
//     e.preventDefault()
//     let a=num1.current.value
//     let b=num2.current.value
//     setres(parseInt(a)+parseInt(b))
//   }
//   let subtraction=(e)=>{
//     e.preventDefault()
//     let a=num1.current.value
//     let b=num2.current.value
//     setres(a-b)
//   }
//   let division=(e)=>{
//     e.preventDefault()
//     let a=num1.current.value
//     let b=num2.current.value
//     setres(a/b)
//   }
//   let multiplication=(e)=>{
//     e.preventDefault()
//     let a=num1.current.value
//     let b=num2.current.value
//     setres(a*b)
//   }
//   return (

//     <div>
//       <form action="">
//         <label htmlFor="">enter first num1</label>
//         <input type="number"ref={num1} /><br /><br />
//         <label htmlFor="">enter num2</label>
//         <input type="number"ref={num2} /><br /><br />
//         <button onClick={addition}>ADD</button>
//         <button onClick={ subtraction}>SUB</button>
//         <button onClick={multiplication}>MUL</button>
//         <button onClick={division}>DIV</button>

//         <h1>RESULT:{res}</h1>

//       </form>
      
//     </div>
//   )
// }

// export default App


//component life cycle methods

// import React, { useState } from 'react'
// import Child from './child'


// const App = () => {
//   let[state,setstate]=useState(0)
//   return (
//     <div>
//       <h1>i am App</h1>
//      {state<10 &&  <Child data={{state,setstate}}/>
//       }
//     </div>
//   )
// }

// export default App



// //!achieving component life cycle by using useefect hook

// import React, { useState } from 'react'
// import Child from './child'

// const App = () => {
//   let[state,setstate]=useState(0)
    
//   return (
//     <div>
    
//       <h1>i am App</h1>
//       <Child data={{state,setstate}}/>

      
//     </div>
//   )
// }

// export default App



//!hadling browser side effect using (width) by using useeffect hook

// import React, { useEffect, useState } from 'react'

// const App = () => {
//   let[width,setwidth]=useState(window.innerWidth)
//   useEffect(()=>{
//     window .addEventListener("resize",()=>{setwidth(window.innerWidth)})
//   },[width])
//   return (
//     <div>
//       <h1> iam App</h1>
//       <h1>width:{width}</h1>
      
//     </div>
//   )
// }

// export default App

// 



//!hadling browser side effect using (height and width) by using useeffect hook

// import React, { useEffect, useState } from 'react'

// const App = () => {
//   let[height,setheight]=useState(window.innerHeight)
//   let[width,setwidth]=useState(window.innerWidth)
//   useEffect(()=>{
//     window .addEventListener("resize",()=>{setheight(window.innerHeight),setwidth(window.innerWidth)})
//   },[height,width])
//   return (
//     <div>
//       <h1> iam App</h1>
//       <h1>height:{height}px</h1>
//       <h1>width:{width}px</h1>
      
//     </div>
//   )
// }

// export default App

//!fetching the databy using useEffecthook

// import React from 'react'

// const App = () => {
//   let[data,setdata]=useState([])
//   useEffect(()=>{
//     window.fetch("https://jsonplaceholder.typicode.com/users")
//     .then((x)=>x.json())
//     .then((y)=>{setdata()})
//     .catch(console.log("error message handled"))
//   },[])
//   return (
//     <div>
//       <h1>data:</h1>
//       {
//         data.map((x)=>{
//           return(
//                <>
//           <img src={x.avatar_url} alt="" />
//           <h1>{x.id}:{x.login}</h1>
//             </>
//           )
         
//           }
//         })
//       }
      
//     </div>
//   )
// }

// export default App


//!fetching data by using async and await

// import React from 'react'

// const App = () => {
//   let[data,setdata]=useState([])
//   useEffect(()=>{
//     let fetsa
//     let data=await.fetch("https://jsonplaceholder.typicode.com/users")
//     let finaldata=await data.json()
//     setdata(finaldata)
//   }
//   finaldata()
// },[])
  
//   return (
//     <div>
//       <h1>final data:</h1>
//       {
//         data.map(x)=>{
//           return(
//             <>
//             <img src={x. username} alt="" />
//             </>
//           )
//       }
      
//     </div>
//   )
// }

// export default App




// import React, { useState } from 'react'
// import './App.css'

// const App = () => {
//   let[todolist,updatetodo]=useState([{
//     id:1,
//     task:"learn html"
//   },{
//     id:2,
//     task:"learn css"

//   },{
//     id:2,
//     task:"learn js"
//   }])
//   let[todoinput,updateinput]=useState("")
//   let[nextid,setnextid]=useState(4)
//   function Addnewtodo(){
//     if(todoinput=="")
//     {
//       alert("please enter task")
      
//     }
//     else{
//       let newtodos=[
//         ...todolist,{id:nextid,task:todoinput}
//       ]
//       updatetodo(newtodos)
//         setnextid(nextid+1)
      
      
//     }
//     updateinput("")
//   }
//     function deletetodo(id){
//       let mytodo=todolist.filter((todo)=>todo.id !==id)
//       updatetodo(mytodo)

//     }
  
//   return (
//     <div className='container w-50 mt-5'>
//       <div className='input-group'>
//         <input className='form-control'type="text" value={todoinput} placeholder='Enter the task'onChange={(e)=>{updateinput(e.target.value)}}/>
//         <button className='btn btn-danger'onClick={Addnewtodo}>ADD</button>

//       </div>
//       <ul className='list-group mt-5'>
//         {
//           todolist.map((todo)=>{
//             return(
//               <li key={todo.id}className='list-group-item'>
//                 <p className='m-0'>{todo.task}</p>
//                 <button className='btn btn-primary'
//                 onClick={()=>deletetodo(todo.id)}>❎
                  
//                 </button>
//               </li>
//             )
//           })
//         }

//       </ul>
      
      
//     </div>
//   )
// }

// export default App



// import React from 'react'
// import Child from './child'
// import download from "../public/sasint-father-1822528.jpg"

// const App = () => {
//   return (
//     <div>
//     <Child data="money" sum="job"/>
//      <Child data="milk" sum="cash"/>
//       <Child data="juice" sum="june"/>
      
//     </div>
//   )
// }

// export default App


// //!dynamic rendering 

// import Father from "./father"
// import  './child.css'

// function App(){
//   return(
//     <div >
//       <Father/>
//     </div>
//   )
// }
// export default App



// import { useState, useEffect } from 'react'
// import './App.css'

// function App() {
//   const API_URL = "http://localhost:8080/api/posts"

//   const [title, setTitle] = useState("")
//   const [caption, setCaption] = useState("")
//   const [platform, setPlatform] = useState("Instagram")
//   const [status, setStatus] = useState("DRAFT")
//   const [posts, setPosts] = useState([])
//   const [editingId, setEditingId] = useState(null)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [statusFilter, setStatusFilter] = useState("ALL")

//   async function loadPosts() {
//   try {
//     const response = await fetch(API_URL)

//     if (!response.ok) {
//       throw new Error("Failed to fetch posts")
//     }

//     const data = await response.json()

//     setPosts(data)

//   } catch (error) {
//     console.error("Error loading posts:", error)
//   }
// }
// useEffect(() => {
//   loadPosts()
// }, [])

 
// async function createPost(e) {
//   e.preventDefault()

//   const postData = {
//     title,
//     caption,
//     platform,
//     status
//   }

//   try {
//     let response

//     if (editingId !== null) {
//       // Update existing post
//       response = await fetch(`${API_URL}/${editingId}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(postData)
//       })
//     } else {
//       // Create new post
//       response = await fetch(API_URL, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(postData)
//       })
//     }

//    if (!response.ok) {
//   const errorText = await response.text()

//   console.log("Status:", response.status)
//   console.log("Backend response:", errorText)

//   throw new Error("Failed to save post")
// }

//     // Get updated data from database
//     await loadPosts()

//     // Clear form
//     setTitle("")
//     setCaption("")
//     setPlatform("Instagram")
//     setStatus("DRAFT")
//     setEditingId(null)

//   } catch (error) {
//     console.error("Error:", error)
//     alert("Unable to save post")
//   }
// }
// function editPost(post) {
//   setTitle(post.title)
//   setCaption(post.caption)
//   setPlatform(post.platform)
//   setStatus(post.status)
//   setEditingId(post.id)
// }
// async function deletePost(id) {
//   const confirmDelete = window.confirm(
//     "Are you sure you want to delete this post?"
//   )

//   if (!confirmDelete) return

//   try {
//     const response = await fetch(`${API_URL}/${id}`, {
//       method: "DELETE"
//     })

//     if (!response.ok) {
//       throw new Error("Failed to delete post")
//     }

//     await loadPosts()

//   } catch (error) {
//     console.error("Delete error:", error)
//     alert("Unable to delete post")
//   }
// }

// const filteredPosts = posts.filter(post => {

//   const matchesSearch = post.title
//     .toLowerCase()
//     .includes(searchTerm.toLowerCase())

//   const matchesStatus =
//     statusFilter === "ALL" ||
//     post.status === statusFilter

//   return matchesSearch && matchesStatus

// })

//   return (
//     <div className="app">

//       <h1>SocialPost Manager</h1>
//       <p>Manage all your social media posts.</p>

//       <div className="dashboard">

//         <div className="card">
//           <h3>Total Posts</h3>
//           <h2>{posts.length}</h2>
//         </div>

//         <div className="card">
//           <h3>Draft Posts</h3>
//           <h2>{posts.filter(post => post.status === "DRAFT").length}</h2>
//         </div>

//         <div className="card">
//           <h3>Published Posts</h3>
//           <h2>{posts.filter(post => post.status === "PUBLISHED").length}</h2>
//         </div>

//       </div>

//       <h2>{editingId !== null ? "Edit Post" : "Create New Post"}</h2>

//       <form onSubmit={createPost}>

//         <input
//           type="text"
//           placeholder="Enter post title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           required
//         />

//         <textarea
//           placeholder="Enter post caption"
//           value={caption}
//           onChange={(e) => setCaption(e.target.value)}
//           required
//         />

//         <select
//           value={platform}
//           onChange={(e) => setPlatform(e.target.value)}
//         >
//           <option value="Instagram">Instagram</option>
//           <option value="Facebook">Facebook</option>
//           <option value="LinkedIn">LinkedIn</option>
//         </select>

//         <select
//           value={status}
//           onChange={(e) => setStatus(e.target.value)}
//         >
//           <option value="DRAFT">Draft</option>
//           <option value="PUBLISHED">Published</option>
//         </select>

//        <button type="submit">
//   {editingId !== null ? "Update Post" : "Create Post"}
// </button>

//       </form>

//       <h2>My Posts</h2>
//       <input
//   type="text"
//   placeholder="Search posts by title..."
//   value={searchTerm}
//   onChange={(e) => setSearchTerm(e.target.value)}
// />

// <select
//   value={statusFilter}
//   onChange={(e) => setStatusFilter(e.target.value)}
// >
//   <option value="ALL">All Posts</option>
//   <option value="DRAFT">Draft</option>
//   <option value="PUBLISHED">Published</option>
// </select>

//       {filteredPosts.map(post => (
//         <div className="card" key={post.id}>
//           <h3>{post.title}</h3>
//           <p>{post.caption}</p>
//           <p>Platform: {post.platform}</p>
//           <p>Status: {post.status}</p>
//           <button onClick={() => editPost(post)}>
//   Edit
// </button>

// <button onClick={() => deletePost(post.id)}>
//   Delete
// </button>
          
//         </div>
//       ))}

//     </div>
//   )
// }

// export default App

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import CreatePost from './pages/CreatePost'
import MyPosts from './pages/MyPosts'
import EditPost from './pages/EditPost'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'

import ProtectedRoute from './ProtectedRoute'
import { Toaster } from 'sonner'

function App() {
  return (
    <BrowserRouter>
     <Toaster
        position="top-right"
        richColors
        closeButton
        duration={3000}
      />
      <Routes>
        <Route path="/reset-password" element={<ResetPassword />} />
        
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/my-posts" element={<MyPosts />} />
          <Route path="/edit-post/:id" element={<EditPost />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App





