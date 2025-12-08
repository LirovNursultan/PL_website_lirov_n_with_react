const Navbar = () => {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Missions', path: '/#missions' },
    { name: 'About', path: '/#about' },
    { name: 'Contact', path: '/#contact' }
  ];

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
          <h1 style={{ margin: 0 }}>NASA Missions Archive</h1>
        </div>
        
        <div style={{ display: 'flex', gap: '2rem' }}>
          {navItems.map((item, index) => (
            <a 
              key={index}
              href={item.path}
              style={{
                color: '#fff',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '5px',
                transition: 'all 0.3s ease',
                background: 'rgba(255, 255, 255, 0.1)'
              }}
              onMouseOver={(e) => e.target.style.background = 'rgba(0, 210, 255, 0.3)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;