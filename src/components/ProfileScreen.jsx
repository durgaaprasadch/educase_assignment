import { useRef } from 'react';
import './ProfileScreen.css';

export default function ProfileScreen({ user, onUpdateUser, onLogout }) {
  const fileInputRef = useRef(null);

  // Default avatar image matching specs mockup
  const defaultAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150';

  // Trigger hidden file chooser when clicking editing button
  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  // Convert uploaded file to base64 Data URL to update avatar
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateUser({
          ...user,
          avatar: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Fallback icon if portrait load fails
  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23cbcbcb"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>';
  };

  return (
    <div className="screen-container profile-container">
      {/* Click header to logout and return to landing screen */}
      <div className="profile-header" onClick={onLogout} title="Click to logout/go back">
        <h2 className="profile-header-title">Account Settings</h2>
      </div>

      <div className="profile-content-wrap">
        <div className="user-info-row">
          <div className="avatar-wrapper">
            <img 
              src={user.avatar || defaultAvatar} 
              alt={user.name} 
              className="user-avatar"
              onError={handleImageError}
            />
            <button 
              type="button" 
              className="avatar-edit-btn" 
              onClick={handleAvatarClick}
              title="Upload profile picture"
            >
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3c-.46-4.17-3.77-7.48-7.94-7.94V1h-2v2.06C6.83 3.52 3.52 6.83 3.06 11H1v2h2.06c.46 4.17 3.77 7.48 7.94 7.94V23h2v-2.06c4.17-.46 7.48-3.77 7.94-7.94H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z" />
              </svg>
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              style={{ display: 'none' }}
            />
          </div>

          <div className="user-text-details">
            <h3 className="user-name">{user.name}</h3>
            <p className="user-email">{user.email}</p>
          </div>
        </div>

        <div className="profile-description">
          <p>
            Lorem Ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
          </p>
        </div>

        {/* Dashed line matching screen 4 specs */}
        <div className="profile-dashed-line"></div>
      </div>
    </div>
  );
}
