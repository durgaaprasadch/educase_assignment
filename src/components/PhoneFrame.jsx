import './PhoneFrame.css';

export default function PhoneFrame({ children }) {
  return (
    <div className="phone-device">
      <div className="phone-screen">
        <div className="phone-content">
          {children}
        </div>
      </div>
    </div>
  );
}
