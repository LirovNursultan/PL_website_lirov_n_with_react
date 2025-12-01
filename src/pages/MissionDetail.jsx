import { useParams, useNavigate } from 'react-router-dom';
import { missions } from '../data/missions';

const MissionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const mission = missions.find(m => m.id === parseInt(id));

  if (!mission) {
    return <div>Mission not found!</div>;
  }

  return (
    <div className="detail-container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Missions
      </button>
      
      <div className="detail-card">
        <img 
          src={mission.image} 
          alt={mission.name}
          className="detail-image"
        />
        
        <div className="detail-header">
          <h1 className="detail-title">{mission.name}</h1>
          <div className="mission-badge">{mission.planet}</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <h3 style={{ color: '#00d2ff' }}>Launch Year</h3>
            <p>{mission.year}</p>
          </div>
          <div>
            <h3 style={{ color: '#00d2ff' }}>Duration</h3>
            <p>{mission.duration}</p>
          </div>
          <div>
            <h3 style={{ color: '#00d2ff' }}>Crew</h3>
            <p>{mission.crew}</p>
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ color: '#00d2ff', marginBottom: '1rem' }}>Mission Overview</h2>
          <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>{mission.details}</p>
        </div>

        <div>
          <h2 style={{ color: '#00d2ff', marginBottom: '1rem' }}>Key Achievements</h2>
          <div className="achievements-grid">
            {mission.achievements.map((achievement, index) => (
              <div key={index} className="achievement-card">
                ⭐ {achievement}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionDetail;