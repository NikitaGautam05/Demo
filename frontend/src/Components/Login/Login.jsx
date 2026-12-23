import React, { useState } from 'react';
import './Login.css';
import { Link } from 'react-router-dom';

function Login({ onLoginSuccess }) {
  const [form, setForm] = useState({ Email: '', Password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch('http://localhost:5104/login/checkUserExist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.status && data.token) {
        setMessage('Login successful!');
        if (onLoginSuccess) onLoginSuccess(data.token);
      } else {
        setMessage(data.message || 'Login failed.');
      }
    } catch (err) {
      setMessage('Error connecting to server.');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <input name="Email" type="email" placeholder="Email" value={form.Email} onChange={handleChange} required />
        <input name="Password" type="password" placeholder="Password" value={form.Password} onChange={handleChange} required />
        <button type="submit">Login</button>
        {message && <p>{message}</p>}
      </form>
      <div className="login-switch" style={{ marginTop: '1rem', textAlign: 'center' }}>
        Don't have an account? <Link to="/register" style={{ textDecoration: 'none' }}>Sign up</Link>
      </div>
    </div>
  );
}

export default Login;