import { useEffect,useState } from "react";
export default function Users() {
    const [users,setUsers]=useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>response.json())
        .then((data)=>setUsers(data));
    },[]);

  return (
    <div>
        <h2>Users List</h2>
        {users.map((user)=>(
            <div key={user.id} id="use">
                <h3>{user.name}</h3>
                <label>email: {user.email}
                </label><br />
                <label htmlFor="">address: {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</label>
    </div>
        ))}
        
    </div>
  )
}