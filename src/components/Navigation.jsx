import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import '../styles/Home.css'
export default function Navigation() {
    let location=useLocation()
    let navigate=useNavigate();
    //map each route to a page number
    let pages=['/','/register','/login','/settings']
    const current=pages.indexOf(location.pathname)
    const total=pages.length;
    // for the prev arrow
    const prevNum=()=>{
            let prevIndex=current - 1;
                if(prevIndex<0) {
                 prevIndex=total-1; // loop back to last page
                }
                navigate(pages[prevIndex]);
    }
    // for the next arrow
    const nextNum=()=>{
         let nextIndex=current + 1;
            if (nextIndex >=total) {
                nextIndex=0; // loop back to first page
                }
            navigate(pages[nextIndex]);
    }
  return (
    <div className='navigation'>
        <button className="nav-btn" onClick={()=>{navigate('/')}}>🏠</button>
        <button className="nav-btn" onClick={prevNum}>{"<"}</button>
        <span>{current+1} of {total}</span>
        {/* goes to next page */}
        <button className="nav-btn" onClick={nextNum}>{">"} </button>
    </div>
  )
}
