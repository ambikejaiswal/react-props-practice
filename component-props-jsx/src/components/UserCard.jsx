import React from 'react'
import profile from '../assets/profile.jpg'
import "./UserCard.css"

const UserCard = (props) => {    
 return (
    <div className='user-container' style={props.style}>
      <p id='user-name'>{props.name}</p>
      <img id='user-img' src={props.image} alt='love'></img>
      <p id='user-desc'>Description about Birds</p>
    </div>
  )
}

export default UserCard;
