import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css'; // Add your CSS styles here

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Add your login logic here
        console.log('Username:', username);
        console.log('Password:', password);
        navigate('/dashboard');
    };

    const navigateToSignup = () => {
        navigate('/signup');
    };

    return (
        <div className="login-page">
          <div className="login-container">
            <h2>Login</h2>
      
            <form onSubmit={handleLogin}>
              <div className="input-group">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                <label>Username</label>
              </div>
      
              <div className="input-group">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <label>Password</label>
              </div>
      
              <button type="submit">Login</button>
            </form>
      
            <p>
              Don't have an account?{" "}
              <span className="signup-link" onClick={navigateToSignup}>
                Sign up here
              </span>
            </p>
          </div>
        </div>
      );
      
};

export default Login;