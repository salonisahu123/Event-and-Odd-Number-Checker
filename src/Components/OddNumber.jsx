import React from 'react'

const OddNumber = ({odd}) => {
  return (
    <div className='h-[200px] w-[200px] bg-blue-600 rounded-2xl flex flex-col justify-start items-center p-3 overflow-auto'>
      <h1 className='text-white text-2xl font-bold mb-2'>Odd Numbers</h1>
      {odd.length === 0 ? (
        <p className='text-white'>No odds yet...</p>
      ) : (
        <ul className='text-white space-y-1'>
          {odd.map((num, index) => (
            <li key={index}>{num}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default OddNumber
