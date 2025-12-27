import React, { useState } from 'react'

import EvenNumber from './Components/EvenNumber'
import OddNumber from './Components/OddNumber'

const App = () => {
  const [input, setInput] = useState("")
  const [even, setEven] = useState([])  // array banaya
  const [odd, setOdd] = useState([])    // array banaya

  const eventNumber = (e) => {
    setInput(e.target.value) 
  }

  const click = () => {
    const num = Number(input)
    if (!isNaN(num)) {
      if (num % 2 === 0) {
        setEven([...even, num])   // naya even add
      } else {
        setOdd([...odd, num])     // naya odd add
      }
    }
    setInput("") // input reset karne ke liye
  }

  return (
    <div className='h-screen w-screen bg-blue-100 flex flex-col items-center justify-center'>
      <h1 className=' text-3xl font-bold text-black mb-4'>Even or Odd Checker</h1>

      <div className='flex gap-4 mb-[1vw]'>
        <input 
          value={input}
          onChange={eventNumber}  
          className='border rounded-xl px-3 py-2'  
          type="number" 
          placeholder='Enter number' 
        />

        <button 
          onClick={click} 
          className='bg-blue-600 rounded-xl text-white font-bold px-3'
        >
          Check
        </button>
      </div>

      <div className='flex gap-4'>
        <EvenNumber even={even} />
        <OddNumber odd={odd} />
      </div>
    </div>
  )
}

export default App
