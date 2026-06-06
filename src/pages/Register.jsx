import React,{useState} from 'react'
import Navigation from '../components/Navigation'
import '../styles/Register.css'

export default function Register() {
  const [formData, setFormData] = useState({
                                        name: "",
                                        phonenum:"",
                                        email: "",
                                        password: "",
                                        companyname: "",
                                         IsAgency: "yes",
                                      });
   const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
   const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register form submitted:", formData);
  };
  return (
    <>
      <div className="reg-container">
        <h2>Create your PopX account</h2>
        <form className="reg-form" onSubmit={handleSubmit}>
          <label>Name</label>
          <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange}/>
           <label>Phone Number</label>
          <input type="number" name="number" placeholder="Enter your PhoneNumber" value={formData.phonenum} onChange={handleChange}/>
           <label>Email</label>
          <input type="email" name="email" placeholder="Enter your Email" value={formData.email} onChange={handleChange}/>
          <label>Password</label>
          <input type="password" name="password" placeholder="Enter your Password" value={formData.password} onChange={handleChange}/>
          <label>Company Name</label>
          <input type="text" name="name" placeholder="Enter your CompanyName" value={formData.companyname} onChange={handleChange}/>
            {/* Radio buttons field */}
        <label>Are You Agency</label>
        <div className="radio-group">
          <label><input type="radio" name="IsAgency" value="Yes" checked={formData.IsAgency === "yes"} onChange={handleChange}/>
            yes
          </label>
          <label>
            <input type="radio" name="IsAgency" value="No" checked={formData.IsAgency ==="no"} onChange={handleChange}/>
          No</label>
          </div>
          <button type="submit" className="btn register">Register</button>
        </form>
        <Navigation/>
      </div>
       
    </> 
  )
}
