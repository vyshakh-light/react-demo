import { useState,useEffect } from "react";
export default function Users() {
     const [users,setUsers]=useState([]);
     const [q,setQ]=useState("");
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>response.json())
        .then((data)=>setUsers(data));
    },[]);
return (
    <div>
        <h2>Users List</h2>
        <input placeholder="Search Users" onChange={e=>setQ(e.target.value)}/>
       
        <ul>
             { users
            .filter(user=>user.name.toLowerCase().includes(q.toLowerCase()))
            .map((f,i)=>( <li key={i}>{f.name}</li> ))}
        </ul>
    </div>
);

}

