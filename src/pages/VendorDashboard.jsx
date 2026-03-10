import React from 'react'

export default function VendorDashboard(){
  return (
    <div>
      <h1 className='text-3xl font-bold mb-6'>Vendor Dashboard</h1>
      <div className='card p-6'>
        <p>Vendor features (add product, manage products, add stories) connect to /api/vendors and /api/products.</p>
      </div>
    </div>
  )
}
