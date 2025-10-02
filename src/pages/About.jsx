import React from 'react';
import profilePic from '../assets/profile_pic.jpg'; 
import resumePDF from '../assets/FatimaDabbous_Resume.pdf'; 

function About() {
  const legalName = <center> Fatima Dabbous </center>;
  const aboutMeParagraph = "a Software Engineering Technology student at Centennial College with a background in Public Health & Safety. Outside of tech, I’ve worked as a personal trainer, which taught me how to motivate others, stay disciplined, and perform well under pressure. I bring that same mindset into software development—whether I’m coding a web application, designing a database, or collaborating with a team. I enjoy solving problems, learning new technologies, and building solutions that make processes more efficient and user-friendly.";

  return (
    <div style={{ width: '100%', padding: '0px 350px 0px 350px', boxSizing: 'border-box' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '15px' }}>ABOUT ME</h1>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', justifyContent: 'center', alignItems: 'center' }}>
        <img 
          src={profilePic} 
          alt={`${legalName}'s Headshot`} 
          style={{ width: '250px', height: '250px', borderRadius: '50%', objectFit: 'cover' }}
        />
        
        <div style={{ textAlign: 'center' }}>
          <h2>{legalName}</h2>
          <p style={{ lineHeight: '1.6' }}> <center> I am {aboutMeParagraph} </center></p>
          <a 
            href={resumePDF} 
            download="FatimaDabbous_Resume.pdf" 
            style={{ 
              display: 'inline-block', 
              marginTop: '15px', 
              padding: '10px 20px', 
              backgroundColor: 'lightgreen', 
              color: 'black', 
              textDecoration: 'none', 
              borderRadius: '5px' 
            }}
          >
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;
