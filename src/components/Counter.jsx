import React, { useState } from 'react'
import App from './../App';


const Counter = () => {
  const [count, setCount] = useState(0)

  // Increment Handler
  const handleIncrement = () => {
setCount(count + 1)
  }

// Decrement Handler
const handleDecrement = () => {
if(count > 0){
  setCount(count - 1)
}
}

    return (
      <div className='min-h-screen bg-black flex justify-center items-center'>
     <div className='bg-white p-6 rounded-lg shadow-md text-center'>
     <h1 className='text-2xl font-bold mb-4 text-gray-800'> My Counter App</h1>
     <p className='text-xl text-gray-600 mb-6'> Count: {count}</p>

<div className='flex space-x-4'>

{/* Increment button */}
<button onClick={handleIncrement} className='bg-blue-600 text-white px-4 py-2 font-semibold rounded-lg hover:bg-blue-700 transition'>Increment</button>

{/* Decrement button */}
<button onClick={handleDecrement} className='bg-red-600 text-white px-4 py-2 font-semibold rounded-lg hover:bg-red-700 transition'>Decrement</button>

{/* Reset button */}
<button onClick={() => setCount(0)} className='bg-gray-600 text-white px-4 py-2 font-semibold rounded-lg hover:bg-gray-700 transition'>Reset</button>
</div>
     </div>
    </div>
  )
}

export default Counter
