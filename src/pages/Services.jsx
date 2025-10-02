import React from 'react';

const NEUTRAL_DARK = '#333333';
const ACCENT_COLOR = '#EACACA'; 

const servicesList = [
  { title: "💻 Front-End Development (React/Angular)", description: "Building modern, responsive, and high-performance user interfaces using component-based architecture." },
  { title: "🗄️ Database Design & SQL", description: "Designing efficient relational databases (MySQL, Oracle SQL) for data integrity and optimal querying." },
  { title: "📝 Software Requirements Analysis", description: "Creating detailed Software Requirements Specifications (SRS) and modeling architecture using UML." },
  { title: "🤝 Agile Collaboration", description: "Working effectively within Agile/Scrum methodologies, contributing to sprint planning and documentation." },
];

const ServiceCard = ({ service }) => (
  <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', borderTop: `4px solid ${ACCENT_COLOR}`, transition: 'background-color 0.2s' }}
       onMouseOver={e => e.currentTarget.style.backgroundColor = ACCENT_COLOR}
       onMouseOut={e => e.currentTarget.style.backgroundColor = 'white'}>
    <h3 style={{ color: NEUTRAL_DARK, marginBottom: '10px' }}>{service.title}</h3>
    <p style={{ color: '#555', fontSize: '0.95em' }}>{service.description}</p>
  </div>
);

function Services() {
  return (
    <div style={{ width: '100%', minHeight: '80vh', padding: '50px 350px 50px 350px', boxSizing: 'border-box', backgroundColor: '#fdf5e6' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '50px', color: '#333' }}>My Core Competencies</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
        {servicesList.map((service, index) => <ServiceCard key={index} service={service} />)}
      </div>
    </div>
  );
}

export default Services;
