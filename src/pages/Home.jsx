import React, {useEffect, useState} from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'
import StoryCarousel from '../components/StoryCarousel'

export default function Home(){
  const [products,setProducts] = useState([])
  const [stories,setStories] = useState([])

  useEffect(()=>{
    axios.get('/api/products').then(r=> setProducts(r.data.slice(0,6))).catch(()=>{})
    axios.get('/api/vendors') // vendors route will 404 unless implemented, ignore
    axios.get('/api/vendors').catch(()=>{})
    // fetch stories - using placeholder route: GET /api/vendors/stories not created; show demo items
    setStories([
      {mediaUrl:'/placeholder1.png', mediaType:'image'},
      {mediaUrl:'/placeholder2.png', mediaType:'image'}
    ])
  },[])

  return (
    <div>
      <div className='header-hero mb-10'>
        <h1 className='text-5xl font-bold'>Summer Sale</h1>
        <p className='mt-2 text-lg'>Up to 70% off on fashion</p>
      </div>

      <h2 className='text-2xl font-bold mb-4'>Stories</h2>
      <StoryCarousel stories={stories} />

      <h2 className='text-2xl font-bold my-6'>Top Recent Products</h2>
      <div className='flex flex-wrap -m-3'>
        {products.map(p=> <ProductCard key={p._id} p={p}/>)}
      </div>
    </div>
  )
}
