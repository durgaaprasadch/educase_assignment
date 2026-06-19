import { useState } from 'react';
import './LoginScreen.css';

export default function LoginScreen({ onNavigate, onLoginSuccess, registeredUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Enable login button only when both fields have some input text
  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setError('');
    const inputEmail = email.trim().toLowerCase();
    
    const defaultUser = {
      name: 'Marry Dee',
      email: 'marry@gmail.com',
      phone: '1234567890',
      company: 'PopX Agency',
      isAgency: 'Yes',
      avatar: null
    };

    // Check entered credentials against registered user or the default profile
    const matchedUser = registeredUser && registeredUser.email.toLowerCase() === inputEmail
      ? registeredUser
      : (inputEmail === 'marry@gmail.com' ? defaultUser : null);

    if (matchedUser) {
      onLoginSuccess(matchedUser);
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="screen-container login-container">
      <div className="login-content-wrap">
        <div className="login-header">
          <h1 className="login-title">Signin to your PopX account</h1>
          <p className="login-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="login-error-msg">{error}</div>}

          <div className={`input-wrapper ${email.length > 0 ? 'active' : ''}`}>
            <input
              type="email"
              id="login-email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              required
              placeholder="Enter email address"
            />
            <label htmlFor="login-email">Email Address</label>
          </div>

          <div className={`input-wrapper ${password.length > 0 ? 'active' : ''}`}>
            <input
              type="password"
              id="login-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              required
              placeholder="Enter password"
            />
            <label htmlFor="login-password">Password</label>
          </div>

          <button
            type="submit"
            className="btn-primary login-btn"
            disabled={!isFormValid}
          >
            Login
          </button>
        </form>

        <div className="login-footer">
          <span>Don't have an account? </span>
          <button 
            type="button" 
            className="footer-link-btn" 
            onClick={() => onNavigate('signup')}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
