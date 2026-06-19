import { useState } from 'react';
import './App.css';
import PhoneFrame from './components/PhoneFrame';
import LandingScreen from './components/LandingScreen';
import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import ProfileScreen from './components/ProfileScreen';

export default function App() {
  // Screen state routing: 'landing', 'login', 'signup', or 'profile'
  const [screen, setScreen] = useState('landing');
  
  // Pre-populated default user profile matching XD mockup details
  const [registeredUser, setRegisteredUser] = useState({
    name: 'Marry Doe',
    email: 'Marry@Gmail.com',
    phone: '1234567890',
    company: 'PopX Ltd',
    isAgency: 'Yes',
    avatar: null
  });
  
  const [currentUser, setCurrentUser] = useState(null);

  const navigateTo = (nextScreen) => {
    setScreen(nextScreen);
  };

  const handleSignupSuccess = (userData) => {
    setRegisteredUser(userData);
    setCurrentUser(userData);
    setScreen('profile');
  };

  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    setScreen('profile');
  };

  // Sync profile edits (like changing picture) back to state
  const handleUpdateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
    if (registeredUser && registeredUser.email.toLowerCase() === updatedUser.email.toLowerCase()) {
      setRegisteredUser(updatedUser);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setScreen('landing');
  };

  const renderActiveScreen = () => {
    switch (screen) {
      case 'landing':
        return <LandingScreen onNavigate={navigateTo} />;
      case 'login':
        return (
          <LoginScreen 
            onNavigate={navigateTo} 
            onLoginSuccess={handleLoginSuccess}
            registeredUser={registeredUser}
          />
        );
      case 'signup':
        return (
          <SignupScreen 
            onNavigate={navigateTo} 
            onSignupSuccess={handleSignupSuccess}
          />
        );
      case 'profile':
        return (
          <ProfileScreen 
            user={currentUser || registeredUser}
            onUpdateUser={handleUpdateUser}
            onLogout={handleLogout}
          />
        );
      default:
        return <LandingScreen onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="app-layout">
      <div className="mockup-viewport">
        <PhoneFrame>
          {renderActiveScreen()}
        </PhoneFrame>
      </div>
    </div>
  );
}
