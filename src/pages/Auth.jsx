import React, {useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

export default function Auth(){
  const [isLogin,setIsLogin] = useState(true)
  const [form,setForm] = useState({})
  const nav = useNavigate()

  const submit = async(e)=>{
    e.preventDefault()
    try{
      const url = isLogin ? '/api/auth/login' : '/api/auth/register'
      const res = await axios.post(url, form)
      localStorage.setItem('token', res.data.token)
      nav('/')
    }catch(e){ alert('Error') }
  }

  return (
    <div className='max-w-md mx-auto'>
      <h1 className='text-3xl font-bold mb-4'>{isLogin ? 'Login' : 'Register'}</h1>
      <form onSubmit={submit} className='card p-6'>
        {!isLogin && <input className='w-full mb-3 p-2 border rounded' placeholder='Name' onChange={e=>setForm({...form,name:e.target.value})} />}
        <input className='w-full mb-3 p-2 border rounded' placeholder='Email' onChange={e=>setForm({...form,email:e.target.value})} />
        <input className='w-full mb-3 p-2 border rounded' placeholder='Password' type='password' onChange={e=>setForm({...form,password:e.target.value})} />
        <div className='flex gap-3'>
          <button className='px-4 py-2 bg-blue-500 text-white rounded'>{isLogin ? 'Login' : 'Register'}</button>
          <button type='button' onClick={()=>setIsLogin(!isLogin)} className='px-4 py-2 border rounded'>{isLogin ? 'Switch to Register' : 'Switch to Login'}</button>
        </div>
      </form>
    </div>
  )
}
