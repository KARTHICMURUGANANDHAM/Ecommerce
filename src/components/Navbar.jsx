import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <div className='bg-white shadow-sm'>
      <div className='container mx-auto px-6 py-4 flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <div className='w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-pink-300 flex items-center justify-center text-white font-bold'>E</div>
          <div className='text-xl font-semibold'>EcoShop</div>
        </div>
        <div className='flex items-center gap-6'>
          <Link to='/products' className='text-gray-600'>Products</Link>
          <Link to='/orders' className='text-gray-600'>Orders</Link>
          <Link to='/cart' className='text-gray-600'>Cart</Link>
          <Link to='/vendor' className='text-gray-600'>Vendor</Link>
          <Link to='/auth' className='px-3 py-1 bg-gradient-to-r from-cyan-400 to-orange-400 text-white rounded-md'>Login / Sign up</Link>
        </div>
      </div>
    </div>
  )
}
