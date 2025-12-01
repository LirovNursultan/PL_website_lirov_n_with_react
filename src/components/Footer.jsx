const Footer = () => {
  return (
    <footer style={{
      background: 'rgba(0, 0, 0, 0.7)',
      padding: '2rem',
      textAlign: 'center',
      marginTop: '3rem',
      backdropFilter: 'blur(10px)',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <p style={{
          color: '#00d2ff',
          fontSize: '1.1rem',
          margin: 0
        }}>
          Made by Nurs. 🚀
        </p>
        <p style={{
          color: '#ccc',
          fontSize: '0.9rem',
          margin: '0.5rem 0 0 0'
        }}>
          Exploring the cosmos through code
        </p>
      </div>
    </footer>
  );
};

export default Footer;