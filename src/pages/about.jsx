import React from 'react';

const About = () => {
  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>About Us ℹ️</h1>
      <p style={textStyle}>Arth Chemical & Cosmetic Industries ke baare mein jaanne ke liye yeh sahi jagah hai. Hum best quality products aur modern billing system provide karte hain.</p>
    </div>
  );
};

const pageStyle = {
  padding: '40px 20px',
  textAlign: 'center',
  fontFamily: 'sans-serif'
};

const titleStyle = {
  color: '#1a6b3a',
  marginBottom: '15px'
};

const textStyle = {
  color: '#555',
  fontSize: '18px',
  maxWidth: '600px',
  margin: '0 auto'
};

export default About;