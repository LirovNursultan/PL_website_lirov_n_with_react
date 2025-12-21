import { Link, useNavigate } from 'react-router-dom';
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const handleFooterLinkClick = (target) => {
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (target) scrollToSection(target);
      }, 100);
    } else {
      if (target) scrollToSection(target);
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const linkButtonStyle = {
    color: '#ccc',
    textDecoration: 'none',
    transition: 'color 0.3s ease',
    background: 'none',
    border: 'none',
    padding: 0,
    font: 'inherit',
    cursor: 'pointer',
    textAlign: 'left'
  };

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
            {[
              { label: 'Home', target: null }, 
              { label: 'All Missions', target: 'missions' },
              { label: 'About Project', target: 'about' },
              { label: 'GitHub', isExternal: true, url: 'https://github.com/LirovNursultan' }
            ].map((item, index) => (
              <li key={index} style={{ marginBottom: '0.5rem' }}>
                {item.isExternal ? (
                  <a 
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ...linkButtonStyle, color: '#00d2ff' }}
                    onMouseOver={(e) => e.target.style.color = '#3a7bd5'}
                    onMouseOut={(e) => e.target.style.color = '#00d2ff'}
                  >
                    → {item.label}
                  </a>
                ) : (
                  <button
                    onClick={() => handleFooterLinkClick(item.target)}
                    style={linkButtonStyle}
                    onMouseOver={(e) => e.target.style.color = '#00d2ff'}
                    onMouseOut={(e) => e.target.style.color = '#ccc'}
                  >
                    → {item.label}
                  </button>
                )}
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