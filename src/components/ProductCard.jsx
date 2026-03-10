import React from 'react'

export default function ProductCard({p}){
  return (
    <div className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-3'>
      <div className='card p-4'>
        <div className='h-56 bg-gray-50 rounded-md flex items-center justify-center overflow-hidden'>
          {p?.images?.[0] ? <img src={p.images[0]} alt={p.title} className='object-contain h-full'/> : <div className='text-gray-300'>No image</div>}
        </div>
        <div className='mt-3'>
          <div className='font-semibold'>{p.title}</div>
          <div className='text-sm text-gray-500'>{p.category}</div>
          <div className='mt-2 font-bold'>₹{p.price}</div>
        </div>
      </div>
    </div>
  )
}
