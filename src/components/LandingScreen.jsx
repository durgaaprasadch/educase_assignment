
import './LandingScreen.css';

export default function LandingScreen({ onNavigate }) {
  return (
    <div className="screen-container landing-container">
      <div className="landing-content-wrap">
        <div className="landing-top-spacer"></div>
        <div className="landing-text-block">
          <h1 className="landing-title">Welcome to PopX</h1>
          <p className="landing-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        
        <div className="landing-actions">
          <button 
            type="button" 
            className="btn-primary" 
            onClick={() => onNavigate('signup')}
          >
            Create Account
          </button>
          
          <button 
            type="button" 
            className="btn-secondary" 
            onClick={() => onNavigate('login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}
