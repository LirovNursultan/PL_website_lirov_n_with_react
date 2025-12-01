import MissionCard from '../components/MissionCard';
import { missions } from '../data/missions';

const Home = () => {
  return (
    <div>
      <div style={{ textAlign: 'center', padding: '3rem 2rem 1rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Explore Cosmic Journeys
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#ccc', maxWidth: '600px', margin: '0 auto' }}>
          Discover humanity's greatest adventures beyond Earth. Click on any mission to explore its incredible story.
        </p>
      </div>
      <div className="missions-grid">
        {missions.map(mission => (
          <MissionCard key={mission.id} mission={mission} />
        ))}
      </div>
    </div>
  );
};

export default Home;