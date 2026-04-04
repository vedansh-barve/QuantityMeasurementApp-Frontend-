import React from 'react';

export default function AuthBrand() {
  return (
    <div className="auth-brand">
      <div className="auth-brand-inner">
        <svg className="auth-brand-svg" width="96" height="96" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="20" width="48" height="24" rx="4" fill="none" stroke="white" strokeWidth="4"/>
  
  {/* Tick marks */}
  <line x1="16" y1="20" x2="16" y2="32" stroke="white" strokeWidth="3"/>
  <line x1="24" y1="20" x2="24" y2="28" stroke="white" strokeWidth="3"/>
  <line x1="32" y1="20" x2="32" y2="32" stroke="white" strokeWidth="3"/>
  <line x1="40" y1="20" x2="40" y2="28" stroke="white" strokeWidth="3"/>
  <line x1="48" y1="20" x2="48" y2="32" stroke="white" strokeWidth="3"/>
</svg>
        <h2>Quantity Measurement App</h2>
      </div>
    </div>
  );
}
