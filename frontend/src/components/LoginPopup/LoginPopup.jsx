import React, { useState } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';

const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Sign Up");

  return (
    <div className='login-popup'>
      <form className="login-popup-container" method='post' action={"/"}>
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt='close'
          />
        </div>
        <div className="login-popup-input">
          {currState === "Sign Up" && (
            <input type="text" placeholder='User Name...' required />
          )}
          <input type="email" placeholder='abc@gmail.com' required />
          <input type="password" placeholder='Password' required />
        </div>
        <button type='submit'>
          {currState === "Sign Up" ? "Create Account" : "Login"}
        </button>
        <div className="login-popup-condition">
          <input type='checkbox' required />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>
        {currState === "Login"
          ? <p>Create a new account? <span onClick={() => setCurrState("Sign Up")}>Click here</span></p>
          : <p>Already have an account? <span onClick={() => setCurrState("Login")}>Login</span></p>
        }
      </form>
    </div>
  );
};

export default LoginPopup;