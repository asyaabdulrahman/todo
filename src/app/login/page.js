"use client"
import { useState } from "react";
import {signInWithEmailAndPassword} from "firebase/auth";
import {auth} from "@/app/lib/firebase";
export default function Login({ onLogin, togglePage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async(e) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    try {
      const user = await signInWithEmailAndPassword(auth, email, password);
      onLogin(user.user);
    } catch (error) {
      // Map the generic code to your specific message
      if (error.code === "auth/invalid-credential") {
        setError("Incorrect email or password. Please try again.");
      } else {
        setError("An unexpected error occurred. Please try again later.");
      }
    }
  };
  //    const user=await signInWithEmailAndPassword(auth,email,password)
   
  //   if (user) {
  //     setError("");
  //     onLogin(user); // Pass user data back to main app state
  //     alert(`Welcome back, ${user.username}!`);
  //   } else {
  //     setError("Invalid email or password. Please try again.");
  //   }
  // };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <button type="submit" className="btn-primary">Login</button>
        </form>

        {error && <p className="auth-error">{error}</p>}

        <p className="auth-footer">
          Don't have an account? <span onClick={togglePage}>Sign up here</span>
        </p>
      </div>
    </div>
  );
}
