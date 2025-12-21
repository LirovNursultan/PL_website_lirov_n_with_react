import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return null;
  }

  const getSpecialtyIcon = (specialty) => {
    switch (specialty) {
      case 'pilot': return '✈️';
      case 'engineer': return '🔧';
      case 'scientist': return '🔬';
      case 'doctor': return '⚕️';
      case 'researcher': return '📊';
      default: return '👨‍🚀';
    }
  };

  // Обработчики для кнопок
  const handleViewMissions = () => {
    navigate('/');
    setTimeout(() => {
      const missionsSection = document.getElementById('missions');
      if (missionsSection) {
        missionsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleEditProfile = () => {
    alert('Profile editing feature is under development! 🚧');
  };

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 2rem' }}>
      <button 
        onClick={() => navigate('/')}
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          color: 'white',
          border: 'none',
          padding: '0.8rem 1.5rem',
          borderRadius: '10px',
          cursor: 'pointer',
          marginBottom: '2rem'
        }}
      >
        ← Back to Home
      </button>
      
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '25px',
        padding: '3rem',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            width: '120px',
            height: '120px',
            background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '4rem',
            marginBottom: '1.5rem'
          }}>
            {getSpecialtyIcon(user.specialty)}
          </div>
          <h1 style={{ 
            color: '#00d2ff', 
            fontSize: '2.5rem',
            marginBottom: '0.5rem'
          }}>
            {user.fullName}
          </h1>
          <p style={{ 
            color: '#ccc',
            fontSize: '1.1rem'
          }}>
            {user.specialty?.charAt(0).toUpperCase() + user.specialty?.slice(1)} • {user.spaceAgency}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={infoCardStyle}>
            <h3 style={{ color: '#00d2ff', marginBottom: '1rem' }}>Personal Info</h3>
            <InfoRow label="Email" value={user.email} />
            <InfoRow label="Country" value={user.country} />
            <InfoRow label="Birth Date" value={user.birthDate ? new Date(user.birthDate).toLocaleDateString() : 'Not specified'} />
          </div>

          <div style={infoCardStyle}>
            <h3 style={{ color: '#00d2ff', marginBottom: '1rem' }}>Mission Details</h3>
            <InfoRow label="Space Agency" value={user.spaceAgency || 'NASA'} />
            <InfoRow label="Specialty" value={user.specialty || 'Astronaut'} />
            <InfoRow label="Experience" value={user.experience ? user.experience.replace('-', ' ') : 'Not specified'} />
          </div>

          <div style={infoCardStyle}>
            <h3 style={{ color: '#00d2ff', marginBottom: '1rem' }}>Account</h3>
            <InfoRow label="Member Since" value={
              user.joinDate || user.registeredAt 
                ? new Date(user.joinDate || user.registeredAt).toLocaleDateString() 
                : 'Today'
            } />
            <InfoRow label="Role" value={user.role || 'Astronaut'} />
            <InfoRow label="Status" value="🚀 Active" />
          </div>
        </div>

        <div style={{
          padding: '2rem',
          background: 'rgba(0, 210, 255, 0.05)',
          borderRadius: '15px',
          borderLeft: '4px solid #00d2ff'
        }}>
          <h3 style={{ color: '#00d2ff', marginBottom: '1rem' }}>Mission Briefing</h3>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            Welcome to your astronaut profile, {user.fullName?.split(' ')[0] || 'Astronaut'}! 
            As a {user.specialty || 'astronaut'} at {user.spaceAgency || 'NASA'}, you have access to all 
            mission data and space food inventory. Continue exploring the cosmos!
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          marginTop: '2rem',
          flexWrap: 'wrap'
        }}>
          <button 
            onClick={handleViewMissions}
            style={actionButtonStyle('#00d2ff')}
          >
            📋 View Missions
          </button>
          <button 
            onClick={handleEditProfile}
            style={actionButtonStyle('#3a7bd5')}
          >
            ⚙️ Edit Profile
          </button>
          <button 
            onClick={handleSignOut}
            style={actionButtonStyle('#ef4444')}
          >
            🚪 Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ label, value }) => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'space-between',
    marginBottom: '0.8rem',
    paddingBottom: '0.8rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
  }}>
    <span style={{ color: '#888' }}>{label}</span>
    <span style={{ color: '#fff', fontWeight: '500' }}>{value}</span>
  </div>
);

const infoCardStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  padding: '1.5rem',
  borderRadius: '15px',
  border: '1px solid rgba(255, 255, 255, 0.1)'
};

const actionButtonStyle = (color) => ({
  background: color,
  color: 'white',
  border: 'none',
  padding: '0.8rem 1.5rem',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '0.9rem',
  transition: 'transform 0.2s ease, opacity 0.2s ease',
  minWidth: '150px'
});

const smallButtonStyle = (color) => ({
  background: color,
  color: 'white',
  border: 'none',
  padding: '0.6rem 1rem',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '0.8rem',
  transition: 'transform 0.2s ease',
  minWidth: '120px'
});

export default ProfilePage;