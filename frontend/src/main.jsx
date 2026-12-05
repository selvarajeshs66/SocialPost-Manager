// import React from "react";
// import ReactDom,{createRoot} from 'react-dom/client'
// let ele=React.createElement("hi",null," iam react without jsx")
// createRoot(document.getElementById("root")).render(ele)
// import React from "react";
// import ReactDom,{createRoot}from 'react-dom/client'

// createRoot(document.getElementById("root")).render(React.createElement("h1",null,"selvarajesh"))

//create an element by using jsx way with using  an  variable
// import React from "react";
// import ReactDom,{createRoot}from 'react-dom/client'
// let a=<h1>good morning</h1>
// createRoot(document.getElementById("root")).render(a)

//create an element by using jsx way without using  an  variable

// import React from "react";
// import ReactDom,{createRoot}from 'react-dom/client'
// createRoot(document.getElementById("root")).render(<h1>goodmorning</h1>)

//creating multiple elements uusing jsx way

// import React from "react";
// import ReactDom,{createRoot}from 'react-dom/client'
// createRoot(document.getElementById("root")).render(<div>
//     <h1>arun</h1>
//     <h1>vijay</h1>
//     <h1>mani</h1>
//     <h1>rajesh</h1>
// </div>)


//fragmments by using fragments method

// import React,{Fragment} from 'react';
// import ReactDom,{createRoot} from 'react-dom/client';

// createRoot(document.getElementById("root")).render(
//     <Fragment>
//         <h1>rajesh</h1>
//         <h2>shyam</h2>
//         <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim, deleniti.</p>
//     </Fragment>
// )

//fragments without using fragments

// import React from 'react';
// import ReactDom,{createRoot} from 'react-dom/client';

// createRoot(document.getElementById("root")).render(
//     <>
//         <h1>rajesh</h1>
//         <h2>shyam</h2>
//         <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim, deleniti.</p>
//     </>
// )


// import React from 'react';
// import ReactDom,{createRoot} from 'react-dom/client';

// createRoot(document.getElementById("root")).render(
//     <>
//       <ol>
//         <li>red</li>
//         <li>green</li>
//       </ol>
//       <ol>
//         <li>blue</li>
//         <li>yellow</li>
//       </ol>


//     </>
// )
// import React from "react";
// import ReactDom,{createRoot} from "react-dom/client";
// createRoot(document.getElementById("root")).render(
//   <h1>hello guys</h1>
// )
// import React from "react";
// import ReactDom,{createRoot} from "react-dom/client";
// let a=<h1>good morning</h1>
// createRoot(document.getElementById("root")).render(a)
 


// import React,{Fragment} from "react";
// import ReactDom,{createRoot}from "react-Dom/client";
// createRoot(document.getElementById("root")).render(
//   <Fragment>
//     <div>
//       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, dicta!</p>
//       <h1>games</h1>
//       <h2>fo'ods</h2>

//       <ol>
//         <li>parrot</li>
//         <li>dogs</li>
//         <li>cats</li>
//         <li>insects</li>
//       </ol>
//     </div>
//   </Fragment>
// )
//using jsxexpressions

// import React from "react";
// import reactdom,{createRoot}from 'react-dom/client'

// let a=50;
// let b=100;
// let city="chennai"
// createRoot(document.getElementById("root")).render(
//   <>
//   <h1>my name is raju</h1>
//   <h1>the sum and b is {a+b}</h1>
//   <h1>i am from {city}</h1>
//   </>
// )

// import React from "react";
// import reactdom,{createRoot}from 'react-dom/client'
// let name="raju"
// let age=24
// let city="andhra"
// let company="tcs"
// createRoot(document.getElementById("root")).render(
//   <>
//   <h1>may name is{name.toUpperCase()}</h1>
//   <h1>my age is{age}yrs old</h1>
//   <h1>i am from {city.toUpperCase()}</h1>
//   <h1>i am workig in{company.toUpperCase()}</h1>
//   </>
// )
// import React from "react";
// import reactdom,{createRoot}from 'react-dom/client'
// let names=["ramesh","suresh","rajesh","gokul"]
// createRoot(document.getElementById("root")).render(
//   <>
//   <h1>my name is {names[0]}</h1>
//   <h1>my name is {names[1]}</h1>
//   <h1>my name is {names[2]}</h1>
//   <h1>my name is {names[3]}</h1>
//   </>
// )



//jsx expression by using object
// import React from "react";
// import reactdom,{createRoot}from 'react-dom/client'
//  let obj={
//   name:"rajesh",
//   age:24,
//   salary:200000000,
//   company:"google"

//  }
//  createRoot(document.getElementById("root")).render(
//   <>
//   <h1>my self{obj.name}</h1>
//   <h1>my age is{obj.age}</h1>
//   <h1>i am getting{obj.salary}salary</h1>
//   <h1>i am working in{obj.company}</h1>
//   </>
//  )
//table
// import React from "react";
// import reactdom,{createRoot}from 'react-dom/client'
// createRoot(document.getElementById("root")).render(
//   <>
//   <table border={2} bgcolor="red"cellPadding={10}cellSpacing={10}color="">
//     <tr>
//       <th>name</th>
//       <th>place</th>
//       <th>age</th>
//     </tr>
//     <tr>
//       <td>munish</td>
//       <td>thootukudi</td>
//       <td>19</td>
//     </tr>
//      <tr>
//       <td>shyam</td>
//       <td>tirunelveli</td>
//       <td>24</td>
//     </tr>
//      <tr>
//       <td>rajesh</td>
//       <td>tirunelveli</td>
//       <td>24</td>
//     </tr>
//   </table>
//   </>
// )


// //creating and linking an FBC componnent
// import React from "react";
// import reactDom,{createRoot} from "react-dom/client";
// import App from "./App";
// createRoot(document.getElementById("root")).render(<App/>)



//creating and linking an cbc componnent
import React from "react";
import reactDom,{createRoot} from "react-dom/client";
import App from "./App";
createRoot(document.getElementById("root")).render(<App/>)




