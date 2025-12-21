export const authService = {
  verifyToken: (token) => {
    try {
      return { valid: true, user: JSON.parse(atob(token.split('.')[1])) };
    } catch (error) {
      return { valid: false };
    }
  },

  // Хеширование пароля (имитация)
  hashPassword: (password) => {
    return btoa(password + 'space_salt');
  },

  validatePasswordStrength: (password) => {
    const errors = [];
    if (password.length < 6) errors.push('At least 6 characters');
    if (!/[A-Z]/.test(password)) errors.push('At least one uppercase letter');
    if (!/[0-9]/.test(password)) errors.push('At least one number');
    
    return {
      valid: errors.length === 0,
      errors
    };
  },

  generateAstronautId: () => {
    const prefix = 'ASTRO';
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}-${random}`;
  },

  validateEmail: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
};

export const demoUsers = [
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