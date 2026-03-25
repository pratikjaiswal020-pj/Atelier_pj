import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('atelier_user')) || null;
    } catch {
      return null;
    }
  });
  const [loading] = useState(false);

  const persistUser = (userData) => {
    if (userData) {
      localStorage.setItem('atelier_user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('atelier_user');
    }
    setUser(userData);
  };

  const login = useCallback(async (email, password) => {
    // Simulate authentication - accept any credentials
    const fullUser = {
      id: 'local-' + Date.now(),
      email,
      full_name: email.split('@')[0],
      user_metadata: {
        first_name: email.split('@')[0],
        last_name: '',
      },
      role: 'user',
    };
    persistUser(fullUser);
    return fullUser;
  }, []);

  // signIn alias (used by LoginPage)
  const signIn = useCallback(async ({ email, password }) => {
    const user = await login(email, password);
    return { data: { user }, error: null };
  }, [login]);

  const register = useCallback(async (name, email, password) => {
    const fullUser = {
      id: 'local-' + Date.now(),
      email,
      full_name: name,
      user_metadata: {
        first_name: name.split(' ')[0],
        last_name: name.split(' ').slice(1).join(' '),
      },
      role: 'user',
    };
    persistUser(fullUser);
    return fullUser;
  }, []);

  // signUp alias (used by RegisterPage)
  const signUp = useCallback(async ({ email, password, options }) => {
    const name = options?.data?.first_name
      ? `${options.data.first_name} ${options.data.last_name || ''}`
      : email.split('@')[0];
    const user = await register(name.trim(), email, password);
    return { data: { user }, error: null };
  }, [register]);

  const logout = useCallback(() => {
    persistUser(null);
  }, []);

  // signOut alias (used by Navbar and AccountPage)
  const signOut = logout;

  const updateProfile = useCallback(async ({ data }) => {
    if (!user) return { error: { message: 'Not logged in' } };
    const updatedUser = {
      ...user,
      user_metadata: {
        ...user.user_metadata,
        ...data,
      },
    };
    persistUser(updatedUser);
    return { data: updatedUser, error: null };
  }, [user]);

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      signIn,
      signUp,
      signOut,
      updateProfile,
      isAdmin: user?.role === 'admin',
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
