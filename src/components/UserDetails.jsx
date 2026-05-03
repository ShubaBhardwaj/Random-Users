import React, { useEffect } from 'react';

const UserDetails = ({ user, onClose }) => {
  if (!user) return null;

  const {
    name,
    gender,
    location,
    email,
    dob,
    registered,
    phone,
    cell,
    picture
  } = user;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="user-details-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="details-header">
          <img 
            src={picture.large} 
            alt={`${name.first} ${name.last}`} 
            className="details-profile-img" 
          />
        </div>
        
        <div className="details-body">
          <h2>{`${name.title} ${name.first} ${name.last}`}</h2>
          <div className="details-subtitle">
            {gender === 'male' ? '♂️' : gender === 'female' ? '♀️' : '👤'} {gender}
          </div>
          
          <div className="details-grid">
            <div className="detail-item full-width">
              <div className="label">Location</div>
              <div className="value">
                {`${location.street.number} ${location.street.name}, ${location.city}, ${location.state}, ${location.country}`}
              </div>
            </div>
            
            <div className="detail-item full-width">
              <div className="label">Email</div>
              <div className="value">{email}</div>
            </div>
            
            <div className="detail-item">
              <div className="label">Date of Birth</div>
              <div className="value">{formatDate(dob.date)} (Age {dob.age})</div>
            </div>
            
            <div className="detail-item">
              <div className="label">Registered</div>
              <div className="value">{formatDate(registered.date)} (With us: {registered.age} yrs)</div>
            </div>
            
            <div className="detail-item">
              <div className="label">Phone</div>
              <div className="value">{phone}</div>
            </div>
            
            <div className="detail-item">
              <div className="label">Cell</div>
              <div className="value">{cell}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
