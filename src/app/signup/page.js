"use client"
import { useState } from "react";
import {createUserWithEmailAndPassword} from "firebase/auth";
import {auth} from "@/app/lib/firebase";
export default function Register({ togglePage }) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async(e) => {
    e.preventDefault();
    
    // const { username, email, password, confirmPassword } = formData;
    const username=formData.username;
    const email=formData.email;
    const password=formData.password;
    const confirmPassword=formData.confirmPassword;

    // Simple  Validation
    if (!username || !email || !password) {
      setMessage("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }



 
  try {
    
    const userCredential = await createUserWithEmailAndPassword(
      auth, 
      email, 
      password
    );

   
    setMessage("Registration successful!");
    
  } catch (error) {
    // Handle Firebase specific errors
    if (error.code === 'auth/email-already-in-use') {
      setMessage("User already exists with this email.");
    } else {
      setMessage(error.message);
    }
  }


//     // Get existing users or empty array
//    // const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
// const users=await createUserWithEmailAndPassword(auth,email,password,)

//     // Check if email already exists
//     if (users.find(u => u.email === email)) {
//       setMessage("User already exists with this email.");
//       return;
//     }
  
    // Save New User
    // const newUser = { username, email, password };
    // existingUsers.push(newUser);
    // localStorage.setItem("users", JSON.stringify(existingUsers));

    // setMessage("Registration successful! You can now log in.");
    // setFormData({ username: "", email: "", password: "", confirmPassword: "" });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
       
        
        <form onSubmit={handleRegister}>
          <input
            name="username"
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          
          <button type="submit" className="btn-primary">Sign Up</button>
        </form>

        {message && <p className="auth-message">{message}</p>}

        <p className="auth-footer">
          Already have an account? <span onClick={togglePage}>Login here</span>
        </p>
      </div>
    </div>
  );
}