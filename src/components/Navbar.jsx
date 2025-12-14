// ЗАМЕНИ ВЕСЬ Navbar.jsx НА ЭТОТ КОД
import { Link } from 'react-router-dom';

const Navbar = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinkStyle = {
    color: '#fff',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    transition: 'all 0.3s ease',
    background: 'rgba(255, 255, 255, 0.1)',
    fontSize: '1rem',
    fontFamily: 'inherit',
    cursor: 'pointer',
    border: 'none'
  };

  return (
    <nav className="navbar">
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem'
          }}>
            🚀
          </div>
          <Link to="/" style={{textDecoration: 'none', color: 'inherit'}}>
            <h1 style={{ margin: 0 }}>NASA Missions Archive</h1>
          </Link>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => window.location.href = '/'}
            style={navLinkStyle}
            onMouseOver={(e) => e.target.style.background = 'rgba(0, 210, 255, 0.3)'}
            onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
          >
            Home
          </button>
          
          <button 
            onClick={() => scrollToSection('missions')}
            style={navLinkStyle}
            onMouseOver={(e) => e.target.style.background = 'rgba(0, 210, 255, 0.3)'}
            onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
          >
            Missions
          </button>
          
          <button 
            onClick={() => scrollToSection('about')}
            style={navLinkStyle}
            onMouseOver={(e) => e.target.style.background = 'rgba(0, 210, 255, 0.3)'}
            onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
          >
            About
          </button>
          
          <Link 
            to="/space-food"
            style={navLinkStyle}
            onMouseOver={(e) => e.target.style.background = 'rgba(0, 210, 255, 0.3)'}
            onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
          >
            Space Food CRUD
          </Link>
          
          <button 
            onClick={() => scrollToSection('contact')}
            style={navLinkStyle}
            onMouseOver={(e) => e.target.style.background = 'rgba(0, 210, 255, 0.3)'}
            onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;