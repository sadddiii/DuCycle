import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('ducycle_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signIn = async (email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    const mockUserData = {
      id: "DXB-CYC-" + Math.random().toString(36).substr(2, 9),
      name: "John Doe",
      email: email,
      points: 2450,
      co2Saved: 125.5,
      level: "Eco Warrior",
      joinedDate: new Date().toISOString(),
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&search_term=person,portrait,professional,neutral"
    };
    setUser(mockUserData);
    localStorage.setItem('ducycle_user', JSON.stringify(mockUserData));
    return mockUserData;
  };

  const signUp = async (name, email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newUser = {
      id: "DXB-CYC-" + Math.random().toString(36).substr(2, 9),
      name: name,
      email: email,
      points: 0,
      co2Saved: 0,
      level: "Beginner",
      joinedDate: new Date().toISOString(),
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&search_term=person,portrait,professional,neutral"
    };
    setUser(newUser);
    localStorage.setItem('ducycle_user', JSON.stringify(newUser));
    return newUser;
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('ducycle_user');
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

export default AuthContext;
