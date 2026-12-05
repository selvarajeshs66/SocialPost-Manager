//props drilling
// import React from "react"
// import Son from "./son"

// let Father=(x)=>{
//   return(
//     <>
//     <h1>i am app</h1>
//     <Son data1={x.data}/>

//     </>
//   )
// }
// export default Father


//!dynamic rendering 

import Child from "./child"

function Father(){
    const array=[{
    username:"selvarajesh",
     password:"rajeshs66",
     city:"chennai",
     age:24
  },
  {
     username:"kartheesh",
     password:"ragu",
     city:"japan",
     age:26
  },
  {
     username:"raja",
     password:"rajeshs66",
     city:"srn puram",
     age:19
  },
  
]
let money=array.filter((bus)=>bus.age<20)

//const Sum=array.map((course,key)=><Child key={key} name={course.username} password={course.password} city={course.city} age={course.age}/> )

  return(
    <div>
      {
       money.map((course,key)=><Child 
        key={key} 
        name={course.username} 
        password={course.password} 
        city={course.city} 
        age={course.age}/> 
        )
      }
    </div>
  )
}
export default Father

