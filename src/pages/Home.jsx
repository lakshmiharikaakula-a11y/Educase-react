import React from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import Navigation from '../components/Navigation'
import { useNavigate } from 'react-router-dom'
import '../styles/Home.css'
export default function Home() {
    let navigate=useNavigate()
  return (
    <div className="Home-container">
    <Header/>
    <div className='btns'>
    <Button type="register" purpose="Create Account" onClick={()=>{navigate("/register")}}/>
    <Button type="login" purpose="Already Register?Login" onClick={()=>{navigate("/login")}}/>
    </div>
    <Navigation/>
    </div>
  )
}
