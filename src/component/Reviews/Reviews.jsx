import React from 'react'
import './Reviews.css'
import userimg from '../../assets/user.png'

const Reviews = () => {
  return (
    <div className='Review'>
      <div className="rev-head"> What People Say About Us</div>
      <div className="rev-desc">Discover real experiences from users who rely on Polloroid to make smarter decisions. From quick polls to meaningful opinions, our community shares honest feedback that helps shape a better polling experience for everyone.</div>
      <div className="rev-cards">
        <div className="rev-card">
          <div className="rev-card-avatar"><img src={userimg} alt="User" /></div>
          <h2>Akash Prajapat</h2>
          <p> “Polloroid makes decision-making super easy. Creating polls is quick, the interface is clean, and seeing real-time results feels amazing.”</p>
        </div>
        <div className="rev-card">
          <div className="rev-card-avatar"><img src={userimg} alt="User" /></div>
          <h2>Shreya Mishra</h2>
          <p> “I love how simple and interactive Polloroid is. It’s perfect for group decisions, college polls, and quick opinions. Highly recommended!”</p>
        </div>
        <div className="rev-card">
          <div className="rev-card-avatar"><img src={userimg} alt="User" /></div>
          <h2>Shivam Shah</h2>
          <p> “A smart and fun platform for polling. Polloroid helps avoid confusion and brings everyone’s opinion together in one place.” </p>
        </div>
      </div>
      { <button className="rev-btn">Feedback 😃</button> }
     

    </div>
  )
}

export default Reviews