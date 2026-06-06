import React from 'react'
import '../styles/Home.css'

export default function Button({purpose,onClick,type}) {
  return (
    <div>
      <button className={`btn ${type}`} onClick={onClick}>{purpose}</button>
    </div>
  )
}
