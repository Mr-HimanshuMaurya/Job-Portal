import React from 'react'

function Page() {
  return (
    <div className='flex flex-col mt-[10%] justify-center items-center'>
        <h1 className='text-2xl text-gray-500'>Sign Up</h1>
        <input className='border border-blue-500 border-b-blue-800 rounded-2xl p-2' placeholder='enter your  name'/>
        <input className='border border-blue-500 border-b-blue-800 rounded-2xl p-2' placeholder='enter your  email'/>
    </div>
  )
};

export default Page