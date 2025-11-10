import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  
  const USERS_KEY = 'apex_users';
  const CURRENT_USER_KEY = 'apex_current_user';

  // ... resto do código do auth (sem JSX)

  return (
    React.createElement(AuthContext.Provider, { value: value }, children)
  );
};

// Exportações para componentes
export const getCurrentUser = () => {
  const user = localStorage.getItem('apex_current_user');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

export const isAdmin = () => {
  const user = getCurrentUser();
  return user?.role === 'admin';
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  if (password.length < 6) {
    return { valid: false, strength: 'weak', message: 'A senha deve ter pelo menos 6 caracteres.' };
  }
  
  if (password.length < 8) {
    return { valid: true, strength: 'weak', message: 'Senha fraca. Recomendamos pelo menos 8 caracteres.' };
  }
  
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const score = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar].filter(Boolean).length;
  
  if (score >= 3 && password.length >= 8) {
    return { valid: true, strength: 'strong', message: 'Senha forte!' };
  } else if (score >= 2) {
    return { valid: true, strength: 'medium', message: 'Senha média. Considere adicionar caracteres especiais.' };
  }
  
  return { valid: true, strength: 'weak', message: 'Senha fraca. Use maiúsculas, números e caracteres especiais.' };
};

export const login = (email, password) => {
  const users = JSON.parse(localStorage.getItem('apex_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return { success: false, message: 'E-mail ou senha incorretos.' };
  }
  
  const currentUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };
  
  localStorage.setItem('apex_current_user', JSON.stringify(currentUser));
  
  return { success: true, message: 'Login realizado com sucesso!', user: currentUser };
};

export const signup = (name, email, password) => {
  const users = JSON.parse(localStorage.getItem('apex_users') || '[]');
  
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'Este e-mail já está cadastrado.' };
  }
  
  const newUser = {
    id: `user-${Date.now()}`,
    name,
    email,
    password,
    role: 'user'
  };
  
  users.push(newUser);
  localStorage.setItem('apex_users', JSON.stringify(users));
  
  return { success: true, message: 'Cadastro realizado com sucesso!' };
};

export const logout = () => {
  localStorage.removeItem('apex_current_user');
};