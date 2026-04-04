import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null);

  function logout() {
    localStorage.removeItem('token');
    setProfile(null);
  }

  return (
    <AuthContext.Provider value={{ profile, setProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}