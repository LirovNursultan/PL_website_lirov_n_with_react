import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();
const demoUsers = [
  {
    id: 1,
    fullName: 'Neil Armstrong',
    email: 'demo@nasa.gov',
    password: 'astronaut123',
    birthDate: '1930-08-05',
    country: 'USA',
    spaceAgency: 'NASA',
    specialty: 'pilot',
    experience: '10+ years',
    role: 'astronaut',
    joinDate: '1962-09-17'
  },
  {
    id: 2,
    fullName: 'Yuri Gagarin',
    email: 'yuri@roscosmos.ru',
    password: 'vostok1',
    birthDate: '1934-03-09',
    country: 'Russia',
    spaceAgency: 'Roscosmos',
    specialty: 'pilot',
    experience: '6-10 years',
    role: 'astronaut',
    joinDate: '1960-03-07'
  }
];

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('spaceUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const register = (userData) => {
    const newUser = {
      ...userData,
      id: Date.now(),
      role: 'astronaut',
      joinDate: new Date().toISOString()
    };
    
    const users = JSON.parse(localStorage.getItem('spaceUsers') || '[]');
    users.push(newUser);
    localStorage.setItem('spaceUsers', JSON.stringify(users));
    localStorage.setItem('spaceUser', JSON.stringify(newUser));
    
    setUser(newUser);
    return { success: true, user: newUser };
  };

  const login = (email, password) => {
    // 1. Сначала проверяем demo пользователей
    const demoUser = demoUsers.find(u => 
      u.email === email && u.password === password
    );
    
    if (demoUser) {
      localStorage.setItem('spaceUser', JSON.stringify(demoUser));
      setUser(demoUser);
      return { success: true, user: demoUser };
    }
    
    // 2. Если не demo, проверяем зарегистрированных пользователей
    const users = JSON.parse(localStorage.getItem('spaceUsers') || '[]');
    const foundUser = users.find(u => 
      u.email === email && u.password === password
    );
    
    if (foundUser) {
      localStorage.setItem('spaceUser', JSON.stringify(foundUser));
      setUser(foundUser);
      return { success: true, user: foundUser };
    }
    
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    localStorage.removeItem('spaceUser');
    setUser(null);
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};