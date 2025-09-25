import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment,decrement, reset, incrementByAmount } from '../redux/counterSlice'

const Counter = () => {
  const [amount,setAmount] = useState(0)
  const {count} = useSelector(state=>state.counterReducer)
  const dispatch =useDispatch()
  const handleIncrementAmount=()=>{
    if(amount){
      dispatch(incrementByAmount(+amount))
     
      
    }else{
      alert("enter a valid amount")
    }
  }
    return (
        <div  className='border rounded border-success p-5'>
          <h1 style={{fontSize:'70px'}} className='text-center'>{count}</h1>
          <div style={{width:'500px'}} className='d-flex justify-content-between my-5'>
            <button onClick={()=>dispatch(decrement())} className='btn btn-warning'>Decrement</button>
            <button onClick={()=>dispatch(reset())} className='btn btn-danger'>Reset</button>
            <button onClick={()=>dispatch(increment())} className='btn btn-success'>Increment</button>
          </div>
        <div className='d-flex justify-content-between align-items-center'>
            <input onChange={(e)=>setAmount(e.target.value)} type="text" placeholder='Enter a number' className='form-control'/>
            <button onClick={()=>handleIncrementAmount()} className='btn btn-primary ms-3' style={{lineHeight:'1'}}>Increment by the number</button>
        </div>
        </div>
    )
}

export default Counter