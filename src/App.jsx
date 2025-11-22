import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './card'
import Budget from './budget'
import Expense from './expense'

function App(props) {
  const[showBuget,setshowBuget]=useState(false)
  const[Amount,setamount]=useState(0)
  const[expense,setexpense]=useState(0)
  const[showExpense,setshowexpense]=useState(false)
  const[array,setarray]=useState([])
  let totalexpense=array.reduce((sum,current)=> sum+Number(current.amount),0)

  console.log(array , totalexpense)
  
  return (
    <>
    <div className='section'>

    <Card name="Total Amount" number={Amount} />
    <Card name="Total Expense" number={totalexpense || 0} />
    <Card name="Remaining Amount" number={Amount-totalexpense} />
    </div>

    <div className="buttons">
   <button onClick={()=>setshowBuget(true)}>Add Budget</button>
   <button onClick={()=>setshowexpense(true)}>Add Expense</button>
    </div>
    <div className="input_boxes">
   {showBuget && <Budget  task="Add Budget" setAmount={setamount} close={setshowBuget} />}
   {showExpense && <Expense task="Add Expensese" setAmount={setexpense} close={setshowexpense} CopyExpense={array} addExpense={setarray}/>}
    </div>
    <div className="arrayshow">
      <table>
        <thead>
        <tr>
          <th>Expense Name</th>
          <th>Date</th>
          <th>Category</th>
          <th>Amount</th>
        </tr>
        </thead>
        <tbody>
      {
        array.map((e,index)=>{
          return(
            <tr key={index}>
              <td>{e.expense_name}</td>
              <td>{e.expense_date}</td>
              <td>{e.category}</td>
              <td>{e.amount}</td>
            </tr>
          )
        })
      }

        </tbody>
      </table>
    </div>
  </>
  )
}
export default App
