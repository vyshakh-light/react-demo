import React, { useState } from 'react'

function Form() {
    const [formdata, setFormdata] = useState({ name: '', address: '', mobile: '' });
  return (
    <div className='form-container'>
        <div className='form-box'>
            <label>name &nbsp;&nbsp;:</label>
        <input  placeholder='enter the name' onChange={(e)=>setFormdata({...formdata, name: e.target.value})}/>
        <br /><label>address &nbsp;:</label>
        <input  placeholder='enter the address' onChange={(e)=>setFormdata({...formdata, address: e.target.value})}/>

        <br /><label>mobile &nbsp;&nbsp;:</label>
        <input  placeholder='enter the mobile' onChange={(e)=>setFormdata({...formdata, mobile: e.target.value})}/>
        <br />
        <h1> you are {formdata.name}</h1>
        <h1> your address is {formdata.address}</h1>
        <h1> your mobile is {formdata.mobile}</h1>
        </div>
        
    </div>
  )
}

export default Form