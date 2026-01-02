import React, { useState, useEffect } from 'react'

export default function Liveclock() {
    const [time, setTime] = useState('');
    useEffect(() => {
        setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    }, []);
  return (
    <div>
        <h1>time :{time}</h1>
    </div>
  )
}

