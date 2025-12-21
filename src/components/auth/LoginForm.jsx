import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.password) newErrors.password = 'Password is required';
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const result = login(formData.email, formData.password);
      
      if (result.success) {
        alert('🚀 Welcome back, astronaut!');
        navigate('/profile');
      } else {
        setErrors({ submit: result.error || 'Invalid email or password' });
      }
    } catch (error) {
      setErrors({ submit: 'Login failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{
      maxWidth: '500px',
      margin: '2rem auto',
      padding: '0 1rem'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        padding: '2.5rem',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '70px',
            height: '70px',
            background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
            borderRadius: '15px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            marginBottom: '1rem'
          }}>
            🔐
          </div>
          <h1 style={{ 
            color: '#00d2ff', 
            fontSize: '2.2rem',
            marginBottom: '0.5rem'
          }}>
            Astronaut Login
          </h1>
          <p style={{ color: '#ccc' }}>
            Access your space mission dashboard
          </p>
        </div>

        {errors.submit && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.2)',
            border: '1px solid #ef4444',
            color: '#fca5a5',
            padding: '1rem',
            borderRadius: '10px',
            marginBottom: '1.5rem'
          }}>
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#00d2ff',
              fontWeight: '500'
            }}>
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="neil@nasa.gov"
              style={inputStyle(errors.email)}
            />
            {errors.email && <span style={errorStyle}>{errors.email}</span>}
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#00d2ff',
              fontWeight: '500'
            }}>
              Password *
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              style={inputStyle(errors.password)}
            />
            {errors.password && <span style={errorStyle}>{errors.password}</span>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%',
              background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
              color: 'white',
              border: 'none',
              padding: '1rem',
              borderRadius: '10px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              opacity: isSubmitting ? 0.7 : 1,
              marginBottom: '1.5rem'
            }}
          >
            {isSubmitting ? 'Connecting...' : '🚀 Launch Login'}
          </button>

          <div style={{ textAlign: 'center', color: '#ccc' }}>
            Don't have an account?{' '}
            <Link 
              to="/register" 
              style={{ 
                color: '#00d2ff', 
                textDecoration: 'none',
                fontWeight: 'bold'
              }}
            >
              Register Now
            </Link>
          </div>

          <div style={{ 
            marginTop: '2rem', 
            padding: '1rem',
            background: 'rgba(0, 210, 255, 0.05)',
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <p style={{ color: '#ccc', fontSize: '0.9rem', margin: 0 }}>
              <strong>Demo credentials:</strong><br/>
              Email: demo@nasa.gov<br/>
              Password: astronaut123
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

const inputStyle = (hasError) => ({
  width: '100%',
  padding: '0.8rem 1rem',
  borderRadius: '8px',
  border: `1px solid ${hasError ? '#ef4444' : 'rgba(255, 255, 255, 0.2)'}`,
  background: 'rgba(255, 255, 255, 0.1)',
  color: 'white',
  fontSize: '1rem',
  fontFamily: 'inherit',
  outline: 'none'
});

const errorStyle = {
  display: 'block',
  marginTop: '0.3rem',
  color: '#fca5a5',
  fontSize: '0.9rem'
};

export default LoginForm;