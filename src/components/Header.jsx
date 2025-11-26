import React from 'react';
import '../styles/Header.css';

const Header = ({ user, handleLogin, handleLogout }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div>
            <h1 className="header-title">GPA Calculator</h1>
            <p className="header-subtitle">Calculate your GPA with ease!</p>
        </div>
        <div className="auth-container">
            {user ? (
                <div className="user-info">
                    <span>Welcome, {user.displayName}</span>
                    <button onClick={handleLogout} className="auth-button logout">Logout</button>
                </div>
            ) : (
                <button onClick={handleLogin} className="auth-button login">Sign in with Google</button>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;