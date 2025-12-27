import React from 'react'

const EvenNumber = ({even}) => {
  return (
    <div className='h-[200px] w-[200px] bg-green-500 rounded-2xl flex flex-col justify-start items-center p-3 overflow-auto'>
      <h1 className='text-white text-2xl font-bold mb-2'>Even Numbers</h1>
      {even.length === 0 ? (<p className='text-white'>No evens yet...</p>): 
      (<ul className='text-white space-y-1'>{even.map((num, index) =>(<li key={index}>{num}</li>))}</ul>)}
    </div>
  )
}

export default EvenNumber
