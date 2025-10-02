import React from 'react';
import { useNavigate } from 'react-router-dom';

const PRIMARY_PINK = '#FFC0CB';
const ACCENT_COLOR = '#F08080';
const TEXT_DARK = '#333333';

function Home() {
  const navigate = useNavigate();
  const missionStatement = "To blend cutting-edge technology with collaborative development practices, delivering robust, user-centric software solutions that solve real-world problems.";

  return (
    <div style={{ 
      width: '100%', 
      padding: '80px', 
      boxSizing: 'border-box', 
      textAlign: 'center' 
    }}>
      <h1 style={{ color: TEXT_DARK, marginBottom: '20px', fontSize: '3em' }}>
        Welcome to My <span style={{ color: ACCENT_COLOR }}>Digital Portfolio</span>
      </h1>
      <p style={{ fontSize: '1.4em', color: '#555', marginBottom: '40px' }}>
        A Software Engineering Technology student passionate about full-stack development.
      </p>

      <div style={{ 
        padding: '40px', 
        backgroundColor: 'white', 
        borderRadius: '12px', 
        boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
        borderLeft: `5px solid ${ACCENT_COLOR}`,
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto 60px auto',
      }}>
        <h2 style={{ color: TEXT_DARK, marginBottom: '20px', fontSize: '2em' }}>My Mission</h2>
        <p style={{ fontSize: '1.2em', lineHeight: '1.8', fontStyle: 'italic', color: ACCENT_COLOR }}>
          ** {missionStatement} **
        </p>
      </div>

      <button 
        onClick={() => navigate('/about')}
        style={{
          padding: '15px 35px',
          fontSize: '1.2em',
          fontWeight: '700',
          backgroundColor: PRIMARY_PINK,
          color: TEXT_DARK,
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
          transition: 'background-color 0.2s, transform 0.2s',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = ACCENT_COLOR;
          e.currentTarget.style.color = 'white';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = PRIMARY_PINK;
          e.currentTarget.style.color = TEXT_DARK;
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        Learn More About Me
      </button>
    </div>
  );
}

export default Home;
