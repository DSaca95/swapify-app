import React, { useState } from "react";

function RegisterForm() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      });

      const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
      };

      const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
      };

    return (
        <div className="registerFormContainer">
      <h2>Registration</h2>
      <form className="registerForm" onSubmit={handleSubmit}>
        <label>
          User Name:
          <input 
            type="text" 
            name="username" 
            value={formData.username} 
            onChange={handleChange} 
            placeholder="Give me an User Name" 
          />
        </label>

        <label>
          Email:
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="Give me your Email address" 
          />
        </label>

        <label>
          Password:
          <input 
            type="password" 
            name="password" 
            value={formData.password} 
            onChange={handleChange} 
            placeholder="Password" 
          />
        </label>

        <label>
          Password again:
          <input 
            type="password" 
            name="confirmPassword" 
            value={formData.confirmPassword} 
            onChange={handleChange} 
            placeholder="Re-Password" 
          />
        </label>

        <button className="signUpButton" type="submit">Sign Up</button>
      </form>
    </div>
      );
}

export default RegisterForm;