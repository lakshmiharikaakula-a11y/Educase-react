import React,{useState} from 'react'
import Navigation from '../components/Navigation'
import '../styles/Login.css'
export default function Login() {
  const [formData, setFormData] = useState({
                                      email: "",
                                      password: "",
                                    });
   const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login form submitted:", formData);
  };
  return (
    <>
     <div className="login-container">
      <h2>Sign in to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <form className="login-form" onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input type="email" name="email" placeholder="Enter email address" value={formData.email} onChange={handleChange}/>
        <label>Password</label>
        <input type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handleChange}/>
        <button type="submit" className="btn login">
          Login
        </button>
      </form>
      <Navigation/>
      </div>
    </>
  )
}
