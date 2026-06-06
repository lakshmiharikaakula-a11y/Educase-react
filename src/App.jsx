import React from 'react'
import Home from './pages/Home'
import { Routes,Route } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Settings from './pages/Settings'

export default function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
         <Route path="/settings" element={<Settings/>}/>
        </Routes>
    </div>
  )
}
