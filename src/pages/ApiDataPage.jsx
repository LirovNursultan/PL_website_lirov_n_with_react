import { useState, useEffect } from 'react';

const ApiDataPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // JSONPlaceholder - бесплатный фейковый API
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=8');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const jsonData = await response.json();
      setData(jsonData);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching API data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 2rem' }}>
      <h1 style={{ 
        color: '#00d2ff', 
        textAlign: 'center',
        marginBottom: '2rem'
      }}>
        📡 API Data from JSONPlaceholder
      </h1>
      
      <p style={{ 
        textAlign: 'center', 
        color: '#ccc', 
        marginBottom: '2rem',
        maxWidth: '800px',
        margin: '0 auto 2rem'
      }}>
        This page demonstrates real API integration by fetching data from 
        <a 
          href="https://jsonplaceholder.typicode.com" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ color: '#00d2ff', marginLeft: '0.3rem' }}
        >
          JSONPlaceholder API
        </a>. 
        Data is loaded dynamically via HTTP request.
      </p>

      {/* Кнопки управления */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        justifyContent: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        <button 
          onClick={fetchData}
          style={{
            background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
            color: 'white',
            border: 'none',
            padding: '0.8rem 1.5rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          🔄 Refresh Data
        </button>
        
        <button 
          onClick={() => setData([])}
          style={{
            background: 'rgba(239, 68, 68, 0.2)',
            color: '#fca5a5',
            border: '1px solid #ef4444',
            padding: '0.8rem 1.5rem',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          🗑️ Clear Data
        </button>
      </div>

      {/* Индикатор загрузки */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{
            display: 'inline-block',
            width: '50px',
            height: '50px',
            border: '3px solid rgba(0, 210, 255, 0.3)',
            borderTop: '3px solid #00d2ff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          <p style={{ color: '#00d2ff', marginTop: '1rem' }}>
            Loading API data from server...
          </p>
        </div>
      )}

      {/* Сообщение об ошибке */}
      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.2)',
          border: '1px solid #ef4444',
          color: '#fca5a5',
          padding: '1.5rem',
          borderRadius: '10px',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0' }}>⚠️ API Error</h3>
          <p style={{ margin: 0 }}>{error}</p>
          <button 
            onClick={fetchData}
            style={{
              marginTop: '1rem',
              background: 'rgba(239, 68, 68, 0.3)',
              color: 'white',
              border: '1px solid #ef4444',
              padding: '0.5rem 1rem',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Отображение данных */}
      {!loading && !error && (
        <>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem',
            color: '#ccc'
          }}>
            <div>
              Showing <strong>{data.length}</strong> items from API
            </div>
            <div>
              Source: <strong>JSONPlaceholder</strong>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {data.map((item) => (
              <div 
                key={item.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  transition: 'transform 0.3s ease'
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem'
                }}>
                  <span style={{
                    background: 'rgba(0, 210, 255, 0.2)',
                    color: '#00d2ff',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>
                    ID: {item.id}
                  </span>
                  <span style={{
                    background: 'rgba(59, 130, 246, 0.2)',
                    color: '#3b82f6',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem'
                  }}>
                    User: {item.userId}
                  </span>
                </div>
                
                <h3 style={{
                  color: '#fff',
                  margin: '0 0 0.8rem 0',
                  fontSize: '1.2rem'
                }}>
                  {item.title.length > 50 ? `${item.title.substring(0, 50)}...` : item.title}
                </h3>
                
                <p style={{
                  color: '#ccc',
                  fontSize: '0.9rem',
                  lineHeight: '1.5'
                }}>
                  {item.body.length > 100 ? `${item.body.substring(0, 100)}...` : item.body}
                </p>
                
                <div style={{
                  marginTop: '1rem',
                  paddingTop: '0.8rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  fontSize: '0.8rem',
                  color: '#888'
                }}>
                  API Post Data
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* CSS для анимации загрузки */}
      <style jsx="true">{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default ApiDataPage;