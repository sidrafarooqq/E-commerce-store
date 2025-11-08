import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import FlashSales from '@/components/Flashsales'
import Categories from '@/components/Categories'
import Products from '@/components/Product'
import Bestsellingproduct from '@/components/Bestsellingproduct'
import Newarrival from '@/components/Newarrival'
import Footer from '@/components/Footer'


function page() {
  return (
    <div>
      <div className='bg-black h-10 text-white flex justify-center items-center'>
        <h1> Summer Sale For All Swim Suits And Free Express Delivery - OFF 50% !ShopNow</h1>
      </div>


<div className="flex space-x-5 justify-between p-4">
      <div><h1><b>Exclusive</b></h1></div>
      <nav>
        <ul className="flex space-x-10">
          <li><Link href="#" >Home</Link></li>
          <li><Link href="#">Contact</Link></li>
          <li><Link href="#">About</Link></li>
          <li><Link href="#">Signup</Link> </li>
        </ul>
      </nav>
      <div className='flex space-x-5'>
       <Image src="/Search Component Set.svg" alt = "cart" height={38} width={243}/>
       <Image src="/Cart1.svg" alt = "cart" height={32} width={32}/>
       <Image src="/Wishlist.png" alt = "wishlist" height={32} width={32}/>
      </div>
      </div>
      <div className='px-10 py-5 justify-end flex items-end pt-16 space-x-60'>
        <ul className=' justify-start text-2xl space-x-3 space-y-2'>
        <li>Women's fashion</li>
        <li> Men's fashion</li>
        <li> Electronics</li>
        <li>Home & lifestyle</li>
        <li>Medicine</li>
        <li>Sports & Outdoor</li>
        <li>Baby's & Toys</li>
        <li>Groceries & Pets</li>
        <li>Health & Beauty</li>
        
      
        </ul>
        <Image src="/Frame 560.svg" alt="frame" height={365}width={892}/>
      </div>
      <FlashSales/>
      <Categories/>
      <Bestsellingproduct/>
      <Products/>
      <Newarrival/>
      <Footer/>
      
      </div>
      
  

   
  )
}

export default page