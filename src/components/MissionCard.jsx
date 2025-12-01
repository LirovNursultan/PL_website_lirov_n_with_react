import { useNavigate } from 'react-router-dom';

const MissionCard = ({ mission }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/mission/${mission.id}`);
  };

  return (
    <div className="mission-card" onClick={handleClick}>
      <img 
        src={mission.image} 
        alt={mission.name}
        className="mission-image"
      />
      <h2 className="mission-name">{mission.name}</h2>
      <div className="mission-planet">{mission.planet}</div>
      <p>{mission.description}</p>
      <div style={{ marginTop: '1rem', color: '#ccc', fontSize: '0.9rem' }}>
        <strong>Year:</strong> {mission.year} | <strong>Duration:</strong> {mission.duration}
      </div>
    </div>
  );
};

export default MissionCard;