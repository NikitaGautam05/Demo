import React, { useState } from 'react';
import './Register.css';
import { Link } from 'react-router-dom';

function Register() {
  const [form, setForm] = useState({
    Name: '',
    Address: '',
    Password: '',
    Email: '',
    PhoneNumber: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch('http://localhost:5104/api/registration/UserRegistration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      console.log('Received response:', data);
      if (data.Status || data.status) {
        setMessage(data.Message || data.message || 'Registration successful!');
      } else {
        setMessage(data.Message || data.message || 'Registration failed.');
      }
    } catch (err) {
      setMessage('Error connecting to server.');
    }
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      <form className="register-form" onSubmit={handleSubmit}>
        <input name="Name" placeholder="Name" value={form.Name} onChange={handleChange} required />
        <input name="Address" placeholder="Address" value={form.Address} onChange={handleChange} required />
        <input name="Email" type="email" placeholder="Email" value={form.Email} onChange={handleChange} required />
        <input name="PhoneNumber" placeholder="Phone Number" value={form.PhoneNumber} onChange={handleChange} required />
        <input name="Password" type="password" placeholder="Password" value={form.Password} onChange={handleChange} required />
        <button type="submit">Register</button>
        {message && <p>{message}</p>}
      </form>
      <div className="register-switch" style={{ marginTop: '1rem', textAlign: 'center' }}>
        Already have an account? <Link to="/login" style={{ textDecoration: 'none' }}>Log in</Link>
      </div>
    </div>
  );
}

export default Register;