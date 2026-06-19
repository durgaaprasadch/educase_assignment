import { useState } from 'react';
import './SignupScreen.css';

export default function SignupScreen({ onNavigate, onSignupSuccess }) {
  // Pre-fill form fields with "Marry Doe" to match screen 3 mockup exactly on load
  const [formData, setFormData] = useState({
    name: 'Marry Doe',
    phone: 'Marry Doe',
    email: 'Marry Doe',
    password: 'Marry Doe',
    company: 'Marry Doe',
    isAgency: 'Yes'
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleRadioChange = (val) => {
    setFormData(prev => ({
      ...prev,
      isAgency: val
    }));
  };

  // Submit button is active only when required fields are filled
  const isFormValid = 
    formData.name.trim() !== '' && 
    formData.phone.trim() !== '' && 
    formData.email.trim() !== '' && 
    formData.password.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    onSignupSuccess({
      name: formData.name.trim(),
      email: formData.email.trim() === 'Marry Doe' ? 'Marry@Gmail.com' : formData.email.trim(),
      phone: formData.phone.trim(),
      company: formData.company.trim(),
      isAgency: formData.isAgency,
      avatar: null
    });
  };

  return (
    <div className="screen-container signup-container">
      <div className="signup-content-wrap">
        <div className="signup-header">
          <h1 className="signup-title">Create your PopX account</h1>
        </div>

        <form onSubmit={handleSubmit} className="signup-form">
          {error && <div className="signup-error-msg">{error}</div>}

          <div className={`input-wrapper ${formData.name.length > 0 ? 'active' : ''}`}>
            <input
              type="text"
              id="signup-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter full name"
            />
            <label htmlFor="signup-name">Full Name<span className="required-star">*</span></label>
          </div>

          <div className={`input-wrapper ${formData.phone.length > 0 ? 'active' : ''}`}>
            <input
              type="text"
              id="signup-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter phone number"
            />
            <label htmlFor="signup-phone">Phone number<span className="required-star">*</span></label>
          </div>

          <div className={`input-wrapper ${formData.email.length > 0 ? 'active' : ''}`}>
            <input
              type="text"
              id="signup-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter email address"
            />
            <label htmlFor="signup-email">Email address<span className="required-star">*</span></label>
          </div>

          <div className={`input-wrapper ${formData.password.length > 0 ? 'active' : ''}`}>
            <input
              type="password"
              id="signup-password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter password"
            />
            <label htmlFor="signup-password">Password<span className="required-star">*</span></label>
          </div>

          <div className={`input-wrapper ${formData.company.length > 0 ? 'active' : ''}`}>
            <input
              type="text"
              id="signup-company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Enter company name"
            />
            <label htmlFor="signup-company">Company name</label>
          </div>

          <div className="radio-group">
            <span className="radio-group-title">
              Are you an Agency?<span className="required-star">*</span>
            </span>
            <div className="radio-options">
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="Yes"
                  checked={formData.isAgency === 'Yes'}
                  onChange={() => handleRadioChange('Yes')}
                />
                <span className="radio-custom"></span>
                Yes
              </label>

              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="No"
                  checked={formData.isAgency === 'No'}
                  onChange={() => handleRadioChange('No')}
                />
                <span className="radio-custom"></span>
                No
              </label>
            </div>
          </div>

          <div className="signup-actions">
            <button
              type="submit"
              className="btn-primary signup-btn"
              disabled={!isFormValid}
            >
              Create Account
            </button>
          </div>
        </form>

        <div className="signup-footer">
          <span>Already have an account? </span>
          <button 
            type="button" 
            className="footer-link-btn" 
            onClick={() => onNavigate('login')}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
