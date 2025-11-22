import React, { useState } from 'react'
import App from './App'
import './budget.css'
export default function Budget(props) {
    const [text, setText] = useState("")
    // const[number,setnumber]=useState()
    
    function add() {
        props.setAmount(text)
    }
    return (
        <>
        <div className="budget">
            <div className='inputs'>
                <h2>{props.task}</h2><hr></hr>
                <label >Amount:</label>
                <input type="Number" onChange={(e) => setText(e.target.value)} />
            </div>
            <div className="buttons">
                <button onClick={add}>{props.task}</button>
                <button onClick={()=>props.close(false)}>cancel</button>
            </div>
        </div>
        </>
    )
}
