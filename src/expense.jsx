import React, { useState } from 'react'
import App from './App'
import './budget.css'
export default function Expense(props) {
    const {addExpense , CopyExpense} = props
    const [text, setText] = useState("")
    const[expense,setexpense]=useState({
        // id:1,
        expense_name:"",
        date:"",
        category:"",
        amount:0
    })
    
    function add() {
        props.setAmount(text)
    }
    function submit(){
    addExpense([...CopyExpense,expense])
    // console.log(expense) 
setexpense({
        // id:1,
        expense_name:"",
        date:"",
        category:"",
        amount:0
    })
    }
    return (
        <>
        <div className="budget">
            <div className='inputs'>
                <h2>{props.task}</h2><hr></hr>
                <label >Expense Name:</label>
                <input type="text"  value={expense.expense_name} onChange={(e) => setexpense({...expense,expense_name:e.target.value})} />
                <label >Date:</label>
                <input type="Date" value={expense.date} onChange={(e)=>setexpense({...expense,date:e.target.value})} />
                <label >Category:</label>
                <input type="text" value={expense.category} onChange={(e) => setexpense({...expense,category:e.target.value})} />
                <label >Amount:</label>
                <input type="Number" value={expense.amount} onChange={(e) => setexpense({...expense,amount:e.target.value})} />
            </div>
            <div className="buttons">
                <button onClick={submit}>Submit</button>
                
                <button onClick={()=>props.close(false)}>cancel</button>
            </div>
            
        </div>
        </>
    )
}
