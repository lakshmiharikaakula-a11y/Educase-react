import React from 'react'
import Navigation from '../components/Navigation'
import '../styles/Settings.css'
export default function Settings() {
  return (
      <div className="account-settings">
        <div>
        <div className="profile-section">
        <img src="https://via.placeholder.com/100" alt="Profile" className="profile-pic"/>
        <div className="profile-info">
          <h2 className="profile-name">Marry Doe</h2>
          <p className="profile-email">Marry@gmail.com</p>
        </div>
      </div>
       <div className="description">
        <p>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
      </div>
       <Navigation/>
      </div>
        
    </div>
  )
}
