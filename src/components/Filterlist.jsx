import { useState } from "react";

export default function Filterlist() {

    const fruits = ["Apple", "Banana", "Orange", "Mango", "Pineapple", "Grapes"];
    const [q,setQ] = useState("");
    return (
        <div>
            <input onChange={e=>setQ(e.target.value)} placeholder="search"/>
            <ul>
                {fruits
                .filter(f=>f.toLowerCase().includes(q.toLowerCase()))
                .map((f,i)=><li key={i}>{f}</li>    )}
            </ul>
        </div>
    );
}