import React, {useEffect, useState} from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

export default function Products(){
  const [items,setItems] = useState([])
  useEffect(()=>{ axios.get('/api/products').then(r=> setItems(r.data)).catch(()=>{}) },[])
  return (
    <div>
      <h1 className='text-3xl font-bold mb-6'>Products</h1>
      <div className='flex flex-wrap -m-3'>
        {items.map(p=> <ProductCard key={p._id} p={p}/>)}
      </div>
    </div>
  )
}
