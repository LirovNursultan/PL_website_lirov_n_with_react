import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const RegisterForm = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthDate: '',
    country: '',
    spaceAgency: 'NASA',
    specialty: 'pilot',
    experience: '0-2',
    acceptTerms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Очищаем ошибку при изменении поля
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.birthDate) newErrors.birthDate = 'Birth date is required';
    if (!formData.country) newErrors.country = 'Country is required';
    if (!formData.acceptTerms) newErrors.acceptTerms = 'You must accept the terms';
    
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
      const result = register({
        ...formData,
        registeredAt: new Date().toISOString()
      });
      
      if (result.success) {
        alert('🎉 Registration successful! Welcome aboard, astronaut!');
        navigate('/profile');
      }
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{
      maxWidth: '600px',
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
            👨‍🚀
          </div>
          <h1 style={{ 
            color: '#00d2ff', 
            fontSize: '2.2rem',
            marginBottom: '0.5rem'
          }}>
            Astronaut Registration
          </h1>
          <p style={{ color: '#ccc' }}>
            Join the space exploration mission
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
          {/* Личная информация */}
          <div style={{
            background: 'rgba(0, 210, 255, 0.05)',
            padding: '1.5rem',
            borderRadius: '15px',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{ color: '#00d2ff', marginBottom: '1rem' }}>Personal Information</h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Neil Armstrong"
                style={inputStyle(errors.fullName)}
              />
              {errors.fullName && <span style={errorStyle}>{errors.fullName}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={labelStyle}>Email *</label>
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
              
              <div>
                <label style={labelStyle}>Birth Date *</label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  style={inputStyle(errors.birthDate)}
                />
                {errors.birthDate && <span style={errorStyle}>{errors.birthDate}</span>}
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Country *</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="United States"
                style={inputStyle(errors.country)}
              />
              {errors.country && <span style={errorStyle}>{errors.country}</span>}
            </div>
          </div>

          {/* Пароли */}
          <div style={{
            background: 'rgba(0, 210, 255, 0.05)',
            padding: '1.5rem',
            borderRadius: '15px',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{ color: '#00d2ff', marginBottom: '1rem' }}>Security</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={labelStyle}>Password *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                  style={inputStyle(errors.password)}
                />
                {errors.password && <span style={errorStyle}>{errors.password}</span>}
              </div>
              
              <div>
                <label style={labelStyle}>Confirm Password *</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat password"
                  style={inputStyle(errors.confirmPassword)}
                />
                {errors.confirmPassword && <span style={errorStyle}>{errors.confirmPassword}</span>}
              </div>
            </div>
          </div>

          {/* Профессиональная информация */}
          <div style={{
            background: 'rgba(0, 210, 255, 0.05)',
            padding: '1.5rem',
            borderRadius: '15px',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{ color: '#00d2ff', marginBottom: '1rem' }}>Professional Details</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={labelStyle}>Space Agency</label>
                <select
                  name="spaceAgency"
                  value={formData.spaceAgency}
                  onChange={handleChange}
                  style={inputStyle()}
                >
                  <option value="NASA">NASA</option>
                  <option value="Roscosmos">Roscosmos</option>
                  <option value="ESA">ESA</option>
                  <option value="CNSA">CNSA</option>
                  <option value="ISRO">ISRO</option>
                  <option value="JAXA">JAXA</option>
                </select>
              </div>
              
              <div>
                <label style={labelStyle}>Specialty</label>
                <select
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  style={inputStyle()}
                >
                  <option value="pilot">Pilot</option>
                  <option value="engineer">Engineer</option>
                  <option value="scientist">Scientist</option>
                  <option value="doctor">Medical Doctor</option>
                  <option value="researcher">Researcher</option>
                </select>
              </div>
            </div>

            <div>
              <label style={labelStyle}>Space Experience</label>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {['0-2 years', '3-5 years', '6-10 years', '10+ years'].map(exp => (
                  <label key={exp} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input
                      type="radio"
                      name="experience"
                      value={exp.replace(' ', '-')}
                      checked={formData.experience === exp.replace(' ', '-')}
                      onChange={handleChange}
                    />
                    <span style={{ color: '#ccc' }}>{exp}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Соглашение */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: '#ccc' }}>
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                style={{ marginTop: '0.3rem' }}
              />
              <span>
                I agree to the <span style={{ color: '#00d2ff', cursor: 'pointer' }}>Terms of Service</span> 
                and <span style={{ color: '#00d2ff', cursor: 'pointer' }}>Privacy Policy</span>. 
                I understand that this is a training simulation for educational purposes.
              </span>
            </label>
            {errors.acceptTerms && <span style={errorStyle}>{errors.acceptTerms}</span>}
          </div>

          {/* Кнопки */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                flex: 1,
                background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
                color: 'white',
                border: 'none',
                padding: '1rem',
                borderRadius: '10px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                opacity: isSubmitting ? 0.7 : 1
              }}
            >
              {isSubmitting ? 'Launching...' : '🚀 Launch Registration'}
            </button>
          </div>

          <div style={{ textAlign: 'center', color: '#ccc' }}>
            Already have an account?{' '}
            <Link 
              to="/login" 
              style={{ 
                color: '#00d2ff', 
                textDecoration: 'none',
                fontWeight: 'bold'
              }}
            >
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

// Стили
const labelStyle = {
  display: 'block',
  marginBottom: '0.5rem',
  color: '#00d2ff',
  fontWeight: '500'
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
  outline: 'none',
  transition: 'border-color 0.3s ease'
});

const errorStyle = {
  display: 'block',
  marginTop: '0.3rem',
  color: '#fca5a5',
  fontSize: '0.9rem'
};

export default RegisterForm;