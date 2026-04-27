import React from 'react'
import { useState } from 'react'


const Counter = () => {
    const [count, setcount] = useState(0)
  return (
    <div className='h-[100vh] flex flex-col justify-center items-center'>
    <div className='text-emerald-500 font-bold text-2xl'>Counter</div>
    <div className='m-3 py-2.5 px-10 rounded-lg text-white bg-gray-600 '>{count}</div>
    <button className='bg-amber-200 px-2 rounded-lg' onClick={() => setcount(count + 1)}>Click to +1</button>
    </div>
  )
}

export default Counter