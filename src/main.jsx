import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles.css'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import Auth from './pages/Auth'
import VendorDashboard from './pages/VendorDashboard'
import Navbar from './components/Navbar'

function App(){
  return (
    <BrowserRouter>
      <Navbar />
      <div className='container mx-auto px-6 py-10'>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/products' element={<Products/>} />
          <Route path='/cart' element={<Cart/>} />
          <Route path='/orders' element={<Orders/>} />
          <Route path='/auth' element={<Auth/>} />
          <Route path='/vendor' element={<VendorDashboard/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
