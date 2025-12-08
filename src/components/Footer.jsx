const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '3rem 2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem'
      }}>
        
        {/* Лого и описание */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem'
            }}>
              🚀
            </div>
            <h3 style={{ color: '#00d2ff', margin: 0 }}>NASA Missions Archive</h3>
          </div>
          <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            Exploring the greatest achievements in space exploration history. 
            From Moon landings to Mars rovers.
          </p>
        </div>

        {/* Быстрые ссылки */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {['Home', 'All Missions', 'About Project', 'GitHub'].map((item, index) => (
              <li key={index} style={{ marginBottom: '0.5rem' }}>
                <a 
                  href="#" 
                  style={{
                    color: '#ccc',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.color = '#00d2ff'}
                  onMouseOut={(e) => e.target.style.color = '#ccc'}
                >
                  → {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Контактная информация */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Contact Info</h4>
          <div style={{ color: '#ccc' }}>
            <p style={{ marginBottom: '0.5rem' }}>📧 lirov_nurs@iuca.kg</p>
            <p style={{ marginBottom: '0.5rem' }}>📞 +996999300088</p>
          </div>
        </div>

      </div>

      {/* Копирайт */}
      <div style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '1.5rem 2rem',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, color: '#00d2ff' }}>
          © {currentYear} Made by Nurs. | Все права защищены
        </p>
        <p style={{ margin: '0.5rem 0 0 0', color: '#ccc', fontSize: '0.9rem' }}>
          This is a student project for educational purposes
        </p>
      </div>
    </footer>
  );
};

export default Footer;