import React from 'react';

const projectData = [
  {
    title: "Car Catalog Website (Web Design)",
    image: '/project_one.png',
    role: "Full-Stack Developer (HTML, CSS, JavaScript)",
    outcome: "Designed and developed a responsive three-page website featuring a car catalog. Implemented filtering functionality to allow users to browse and select cars efficiently. Built an interactive contact form and ensured seamless performance across devices.",
    technologies: "HTML, CSS, JavaScript"
  },
  {
    title: "Retail Inventory Database Application",
    image: '/project_two.jpg',
    role: "Database Architect & Developer",
    outcome: "Designed and developed a retail inventory database using MySQL Server. Enabled users to efficiently find, display, store, add, update, and remove product records, applying relational database concepts to ensure data integrity.",
    technologies: "MySQL, Relational Database Concepts"
  },
  {
    title: "Software Requirements Specification (JetLag App)",
    image: '/project_three.png',
    role: "Agile Team Collaborator & Requirements Analyst",
    outcome: "Collaborated within an Agile team to develop a Software Requirements Specification (SRS) for a self-designed travel application. Defined functional and non-functional requirements, created UML diagrams, and maintained Gantt charts to track milestones.",
    technologies: "UML, Agile Methodologies, Software Requirements Documentation"
  },
];

const ProjectCard = ({ project }) => (
  <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', backgroundColor: 'white', display: 'flex', flexDirection: 'column', height: '100%', transition: 'transform 0.3s' }}
       onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'}
       onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
  >
    <img src={project.image} alt={project.title} style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '5px' }} />
    <h3 style={{ marginTop: '15px', color: '#333' }}>{project.title}</h3>
    <p style={{ fontSize: '0.9em', color: '#555', marginBottom: '10px' }}>*{project.role}*</p>
    <p style={{ marginBottom: '15px', lineHeight: '1.4', flexGrow: 1 }}>{project.outcome}</p>
    <div style={{ padding: '5px 10px', backgroundColor: '#f0f4f8', borderRadius: '4px', fontSize: '0.8em', color: '#007BFF', marginTop: 'auto' }}>
      {project.technologies}
    </div>
  </div>
);

function Projects() {
  return (
    <div style={{ width: '100%', padding: '40px', boxSizing: 'border-box', backgroundColor: '#f8f8f8' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px', color: '#2c3e50' }}>My Key Projects & Experience</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
        {projectData.map((project, index) => <ProjectCard key={index} project={project} />)}
      </div>
    </div>
  );
}

export default Projects;
