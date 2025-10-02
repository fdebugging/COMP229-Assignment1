import { NavLink } from 'react-router-dom';

function NavBar() {
  const activeStyle = {
    fontWeight: "bold",
    color: "#FFD700" 
  };

  return (
    <nav style={{
      backgroundColor: '#333',
      color: 'white',
      padding: '10px 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      width: '100%',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        {/* Logo */}
        <div className="custom-logo" style={{ 
          fontSize: '24px', 
          fontWeight: '900', 
          color: '#FFD700' 
        }}>
          FD
        </div>

        {/* Navigation Links */}
        <div style={{ display: 'flex', gap: '20px' }}>
          {['/', '/about', '/projects', '/services', '/contact'].map((path, index) => {
            const names = ['Home', 'About Me', 'Projects', 'Services', 'Contact Me'];
            return (
              <NavLink 
                key={index}
                to={path}
                style={({ isActive }) => isActive ? activeStyle : { color: 'white', textDecoration: 'none' }}
              >
                {names[index]}
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
