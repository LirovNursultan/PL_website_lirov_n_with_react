import MissionCard from '../components/MissionCard';
import { missions } from '../data/missions';

const Home = () => {
  return (
    <div>
      {/* Hero секция */}
      <div style={{ 
        textAlign: 'center', 
        padding: '4rem 2rem 2rem',
        background: 'rgba(0, 0, 0, 0.3)',
        borderRadius: '0 0 30px 30px',
        marginBottom: '3rem'
      }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
          Explore Cosmic Journeys
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: '#ccc', 
          maxWidth: '700px', 
          margin: '0 auto 2rem',
          lineHeight: '1.6'
        }}>
          Discover humanity's greatest adventures beyond Earth. 
          From the first Moon landing to the farthest reaches of interstellar space.
        </p>
        <div style={{
          background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
          display: 'inline-block',
          padding: '0.8rem 2rem',
          borderRadius: '25px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'transform 0.3s ease'
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          Start Exploring
        </div>
      </div>

      {/* Список миссий */}
      <div id="missions" style={{ padding: '0 2rem' }}>
        <h2 style={{ 
          textAlign: 'center', 
          fontSize: '2.5rem', 
          marginBottom: '2rem',
          color: '#00d2ff'
        }}>
          Featured Missions
        </h2>
        <div className="missions-grid">
          {missions.map(mission => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </div>
      </div>

      {/* About секция */}
      <div id="about" style={{ 
        padding: '4rem 2rem',
        marginTop: '3rem',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '30px',
        maxWidth: '1000px',
        margin: '3rem auto'
      }}>
        <h2 style={{ 
          textAlign: 'center', 
          fontSize: '2.5rem', 
          marginBottom: '1.5rem',
          color: '#00d2ff'
        }}>
          About This Project
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          alignItems: 'center'
        }}>
          <div>
            <p style={{ lineHeight: '1.7', fontSize: '1.1rem', marginBottom: '1rem' }}>
              This interactive website showcases the most significant space missions in human history. 
              Built with React.js, it features a modern UI with glass morphism effects and smooth animations.
            </p>
            <p style={{ lineHeight: '1.7', fontSize: '1.1rem' }}>
              The project demonstrates key web development concepts including component-based architecture, 
              routing, state management, and responsive design.
            </p>
          </div>
          <div style={{
            background: 'rgba(0, 210, 255, 0.1)',
            padding: '2rem',
            borderRadius: '20px',
            borderLeft: '4px solid #00d2ff'
          }}>
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Technologies Used</h3>
            <ul style={{ color: '#ccc', lineHeight: '1.8' }}>
              <li>⚛️ React.js</li>
              <li>🔄 React Router</li>
              <li>🎨 CSS3 with Glass Morphism</li>
              <li>📱 Responsive Design</li>
              <li>🚀 NASA Open API Data</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;