import React, { useState, useEffect } from "react";
import { 
  User, Mail, Lock, Eye, EyeOff, CheckCircle, 
  LogOut, LayoutDashboard, Settings, Folder, Loader2, ArrowLeft 
} from 'lucide-react';
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Load saved credentials on startup
  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    const savedName = localStorage.getItem("userName");
    if (savedEmail) {
      setEmail(savedEmail);
      if (savedName) setName(savedName);
    }
  }, []);

  const handlePassword = (e) => {
    const val = e.target.value;
    setPassword(val);
    if (val.length === 0) setStrength("");
    else if (val.length < 6) setStrength("Weak");
    else if (val.match(/[A-Z]/) && val.match(/[0-9]/)) setStrength("Strong");
    else setStrength("Medium");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsLoading(true);

    // Simulated network delay
    await new Promise(r => setTimeout(r, 1000));

    const storedEmail = localStorage.getItem("userEmail");
    const storedPass = localStorage.getItem("userPassword");

    if (isLogin) {
      // DYNAMIC LOGIN CHECK
      if (email === storedEmail && password === storedPass) {
        setLoggedIn(true);
      } else if (!storedEmail) {
        setMessage("No account found. Please Register first.");
      } else {
        setMessage("Incorrect password for this email.");
      }
    } else {
      // REGISTRATION: Save the new credentials
      if (!name || !email || !password) {
        setMessage("Please fill all fields");
      } else {
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);
        localStorage.setItem("userName", name);
        setLoggedIn(true);
        setMessage("Account created and logged in!");
      }
    }
    setIsLoading(false);
  };

  const goBack = () => {
    setLoggedIn(false);
    setMessage("");
  };

  if (loggedIn) {
    return (
      <div className="main-wrapper">
        <div className="glass-card dashboard-view">
          <button className="back-arrow" onClick={goBack} title="Go Back">
            <ArrowLeft size={18} />
          </button>
          
          <div className="success-header">
            <div className="icon-circle"><CheckCircle size={40} /></div>
            <h1>Welcome, {name || "User"}!</h1>
            
          </div>
          
          <div className="dash-grid">
            <div className="dash-tile"><LayoutDashboard size={18} /> Overview</div>
            <div className="dash-tile"><Settings size={18} /> Settings</div>
          </div>

          <button className="logout-btn" onClick={() => setLoggedIn(false)}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-wrapper">
      <div className="glass-card">
        <div className="top-nav">
          <button className="text-back-btn" onClick={() => window.location.reload()}>
            <ArrowLeft size={14} /> Back to Home
          </button>
        </div>

        <div className="card-head">
          <h2>{isLogin ? "Sign In" : "Register"}</h2>
          <p>{isLogin ? "Use your saved credentials" : "Your data stays in your browser"}</p>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <User size={18} className="field-icon" />
              <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}

          <div className="input-group">
            <Mail size={18} className="field-icon" />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="input-group">
            <Lock size={18} className="field-icon" />
            <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={handlePassword} required />
            <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          {password && !isLogin && (
            <div className="strength-meter">
              <div className="track"><div className={`bar ${strength.toLowerCase()}`} /></div>
              <span className={`label ${strength.toLowerCase()}`}>{strength} Strength</span>
            </div>
          )}

          {message && <p className={`message-box ${message.includes('Success') ? 'success' : 'error'}`}>{message}</p>}

          <button className="submit-btn" type="submit" disabled={isLoading}>
            {isLoading ? <Loader2 className="spin" size={20} /> : (isLogin ? "Sign In" : "Register")}
          </button>
        </form>

        <p className="switch-text">
          {isLogin ? "New here?" : "Joined already?"}
          <span onClick={() => { setIsLogin(!isLogin); setMessage(""); }}>
            {isLogin ? " Create Account" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;