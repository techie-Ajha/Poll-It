import React from 'react'
import './about.css'

import about_us from '../../assets/about-us.jpg'
import logo1 from '../../assets/lightbulb.png'
import logo2 from '../../assets/network.png'
import logo3 from '../../assets/results.png'
import logo4 from '../../assets/feedback.png'

const about = () => {
  return (
    <div className='about'>
     <div className='about-head'><h1> About Us</h1> </div>

     <div className='about-description'><p>Helping People Make Better Decision - One Poll At A Time</p></div>

     <div className="do"> <h2>Who We Are</h2> <p>Polaroid is a creative photography brand built around the idea of capturing real moments instantly. We believe that the best memories are unplanned, unfiltered, and full of emotion. Through Polaroid photography, we help people preserve moments that matter—turning everyday experiences into timeless memories..</p> <img className='about-us' src={about_us} alt="" /></div>

     <div className='what'> <p >What We Do</p></div>

     <div className="about-container">
      <div className="about-card"> <img src={logo4} alt="" /> Quick Polls <p> create polls in seconds</p></div>
      <div className="about-card"> <img src={logo3} alt="" />Real Time Results <p>See live opinions instantly</p></div>
      <div className="about-card"><img src={logo2} alt="" /> Easy Sharing <p>Share with anyone, anywhere</p></div>
      <div className="about-card"> <img src={logo1} alt="" />Smart Decisions <p>Make choices with confidence</p></div>
     </div>

      
    </div>
  )
}

export default about



