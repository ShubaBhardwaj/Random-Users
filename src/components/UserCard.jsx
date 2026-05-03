import React from 'react';

const UserCard = ({ user, onClick }) => {
  const { name, picture, gender } = user;
  
  return (
    <div className="user-card" onClick={() => onClick(user)}>
      <img 
        src={picture.thumbnail} 
        alt={`${name.first} ${name.last}`} 
        className="user-thumbnail" 
      />
      <div className="user-info-basic">
        <h3>{`${name.title} ${name.first} ${name.last}`}</h3>
        <p>
          {gender === 'male' ? '♂️' : gender === 'female' ? '♀️' : '👤'} {gender}
        </p>
      </div>
    </div>
  );
};

export default UserCard;
