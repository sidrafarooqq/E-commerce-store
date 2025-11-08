import React from 'react'
import Image from 'next/image'

export default function Newarrival() {
  return (
    <>
    <div className='space-x-28 space-y-5 '>
        <h1 className='text-3xl pl-7'> <b>New Arrival </b></h1>
        <Image src="/Frame 739.svg" alt="frame" height={600}width={1170}/>
    </div>
    <div className='flex space-x-9 pt-20 justify-center pb-36'>
        <div><Image src="/Frame 701.svg" alt="frame" height={161}width={249}/></div>
        <div><Image src="/Frame 702.svg" alt="frame" height={161}width={262}/></div>
        <div><Image src="/Frame 704.svg" alt="frame" height={161}width={256}/></div>
    </div>
    </>
    

    
  )
}

