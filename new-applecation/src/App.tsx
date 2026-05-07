import { useEffect, useState, useTransition } from "react";
import type { Post } from "./types/post";


function App(){

  const [listPost, getList ] = useState<Post[] | null>(null);
   const [pen, transtart] =useTransition()


  useEffect(()=>{
    async function getUsers(){
      
      const userId = await fetch("https://jsonplaceholder.typicode.com/todos");
      const pasokh = await userId.json();
      transtart(()=>{
        getList(pasokh);
      });
     
    }
   getUsers();

  },[]);
    if(pen){
      return(
        <div><h1 style={{textAlign: "center", color: "green"}}>Just a minutes...</h1></div>
      )}
  return (
  
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "repeat(2,1fr)",
      gap: "20px",
    }}>
      {listPost?.map((i:Post)=>(
        <div key={i.id} style={{backgroundColor: "gray",
          padding: "14px",
          borderRadius: "10px"
        }}>
          <h1 style={{color: "white"}}>{i.title}</h1>
        </div>
      ))}
    </div>
  )

}
export default App;