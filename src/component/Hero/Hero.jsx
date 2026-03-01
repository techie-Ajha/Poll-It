import React from 'react'
import './Hero.css'


const Hero = () => {
  return (
    <div className="Hero-section">
      <div className="Hero-left">
        <h1><b>"Stop Guessing. Start Polling."</b></h1>
        <h3><i>Because Better Decisions Need Opinions !</i></h3>


        <p><b>Polloroid</b> is an interactive polling web platform that allows users to create custom polls, vote in real time, and instantly view results. It helps individuals and communities make better decisions by gathering opinions, encouraging engagement, and simplifying choice-making through clean design and easy usability.
          .</p>
        {/* <button className='btn'>LET'S POLL <b>→</b></button> */}
        

         <button
          className="btn"
          onClick={() =>
            document.getElementById("explore").scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          LET'S POLL →
        </button>
        
      </div>
      <div className="Hero-right"></div>
    </div>

  )
}

export default Hero
