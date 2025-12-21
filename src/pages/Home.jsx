import { useState } from 'react';
import MissionCard from '../components/MissionCard';
import { missions } from '../data/missions';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredMissions = missions.filter(mission =>
    mission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mission.planet.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mission.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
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
          maxWidth: '500px',
          margin: '0 auto 2rem',
          position: 'relative'
        }}>
          <input
            type="text"
            placeholder="🔍 Search missions by name, planet or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '1rem 1.5rem',
              paddingLeft: '3rem',
              borderRadius: '25px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              fontSize: '1rem',
              backdropFilter: 'blur(10px)',
              outline: 'none'
            }}
          />
          <div style={{
            position: 'absolute',
            left: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#00d2ff'
          }}>
          </div>
          
          {/* Счетчик найденных миссий */}
          {searchTerm && (
            <div style={{
              marginTop: '0.5rem',
              color: '#00d2ff',
              fontSize: '0.9rem'
            }}>
              Found {filteredMissions.length} mission{filteredMissions.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>
        
        <div style={{
          background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
          display: 'inline-block',
          padding: '0.8rem 2rem',
          borderRadius: '25px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'transform 0.3s ease'
        }}
        onClick={() => {
          const missionsSection = document.getElementById('missions');
          if (missionsSection) {
            missionsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          Start Exploring
        </div>
      </div>

      {/* Список миссий */}
      <div id="missions" style={{ padding: '0 2rem' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <h2 style={{ 
            fontSize: '2.5rem', 
            color: '#00d2ff',
            margin: 0
          }}>
            Featured Missions
          </h2>
          
          {/* Кнопка сброса поиска */}
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              style={{
                background: 'rgba(239, 68, 68, 0.2)',
                color: '#fca5a5',
                border: '1px solid #ef4444',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Clear Search
            </button>
          )}
        </div>
        
        {/* Сообщение если ничего не найдено */}
        {searchTerm && filteredMissions.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '15px',
            border: '1px dashed rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
            <h3 style={{ color: '#00d2ff', marginBottom: '0.5rem' }}>
              No missions found
            </h3>
            <p style={{ color: '#ccc' }}>
              No missions match "{searchTerm}". Try another search term.
            </p>
            <button 
              onClick={() => setSearchTerm('')}
              style={{
                marginTop: '1rem',
                background: 'rgba(0, 210, 255, 0.2)',
                color: '#00d2ff',
                border: '1px solid #00d2ff',
                padding: '0.5rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Show All Missions
            </button>
          </div>
        ) : (
          <div className="missions-grid">
            {filteredMissions.map(mission => (
              <MissionCard key={mission.id} mission={mission} />
            ))}
          </div>
        )}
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
                An educational React.js application exploring space exploration milestones. 
              Features include dynamic routing, responsive design, and interactive UI components.
            </p>
            <p style={{ lineHeight: '1.7', fontSize: '1.1rem' }}>
                Developed as a practical demonstration of modern web development techniques 
              and React ecosystem implementation.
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