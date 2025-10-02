import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Contact() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    contactNumber: '',
    emailAddress: '',
    message: '',
  });

  const contactInfo = {
    phone: '(416) 444-2007',
    email: 'fdabbous@my.centennialcollege.ca',
    location: 'Toronto, ON, Canada'
  };

  const handleInputChange = (event) => {
    const targetName = event.target.name;
    const value = event.target.value;
    setFormData({ ...formData, [targetName]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("--- Form Data Captured ---");
    console.log(formData);
    setFormData({ firstName:'', lastName:'', contactNumber:'', emailAddress:'', message:'' });
    navigate('/');
  };

  return (
    <div style={{ width: '100%', padding: '50px 350px 50px 350px', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', gap: '50px', justifyContent: 'center' }}>
      
      {/* Contact Info Panel */}
      <div style={{ flex: '1 1 300px', padding: '20px', border: '5px solid hotpink', borderRadius: '8px', height: 'fit-content', minWidth: '300px' }}>
        <h2 style={{ textAlign: 'center' }}>LET'S GET IN TOUCH</h2>
        <p style={{ textAlign: 'center' }}>I look forward to discussing how I can contribute to your team and/or project.</p>
        <div style={{ marginTop: '20px' }}>
          <h4 style={{textAlign: 'center'}}>CONTACT DETAILS</h4>
          <p><strong>Phone:</strong> {contactInfo.phone}</p>
          <p><strong>Email:</strong> {contactInfo.email}</p>
          <p><strong>Location:</strong> {contactInfo.location}</p>
        </div>
      </div>

      {/* Contact Form */}
      <div style={{ flex: '2 1 400px', minWidth: '350px' }}>
        <h2 style={{ textAlign: 'center' }}>SEND A MESSAGE</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '15px' }}>
          
          <label>First Name:</label>
          <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required style={{ padding:'10px', border:'1px solid #ccc', borderRadius:'4px' }} />

          <label>Last Name:</label>
          <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required style={{ padding:'10px', border:'1px solid #ccc', borderRadius:'4px' }} />

          <label>Contact Number:</label>
          <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleInputChange} style={{ padding:'10px', border:'1px solid #ccc', borderRadius:'4px' }} />

          <label>Email Address:</label>
          <input type="email" name="emailAddress" value={formData.emailAddress} onChange={handleInputChange} required style={{ padding:'10px', border:'1px solid #ccc', borderRadius:'4px' }} />

          <label>Message:</label>
          <textarea name="message" value={formData.message} onChange={handleInputChange} required rows="5" style={{ padding:'10px', border:'1px solid #ccc', borderRadius:'4px', resize:'vertical' }}></textarea>

          <button type="submit" style={{ padding:'15px', backgroundColor:'lightgreen', color:'black', border:'none', borderRadius:'5px', cursor:'pointer', marginTop:'10px' }}>
            Submit and Redirect
          </button>
        </form>
      </div>

    </div>
  );
}

export default Contact;
