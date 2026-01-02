import { useRef,useEffect } from "react"

export default function Autofocusinput() {
    const inputref=useRef(null);
    useEffect(()=>{
        inputref.current.focus();
    },[]);

  return (
    <div>
        <input ref={inputref} placeholder="Name is mandatory"/>
    </div>
  )
}