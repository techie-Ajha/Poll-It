import React from 'react'
import './explore.css'
import cardimg2 from "../../assets/cardimg2.png"
import cloth from "../../assets/cloth.png"
import cardimg4 from "../../assets/cardimg4.png"
import text from "../../assets/text.png"
import like from "../../assets/like.png"

const explore = () => {
  return (
    <div className='Explores'>
      <p className='heading'>Poll it</p>
      <p className='head-des'>Every picture has a story. On the Explore page, relive emotions frozen in time—from candid smiles to unforgettable adventures. Scroll through hand-picked Polaroids, creative frames, and memories that make every moment feel alive again..</p>
      <div className="card">
        <h3>Username 1</h3>
        <h5>11:57 -26th jan</h5>
        <img src={cardimg2} alt="Quick Polls" />
        <p>Create polls in seconds and get instant votes.</p>
       
      </div> 

      <div className="card">
        <h3>Username 2</h3>
        <h5>11:57 -26th jan</h5>
        <img src={cardimg4} alt="Quick Polls" />
        <p>Create polls in seconds and get instant votes.</p>
        
      </div>

      <div className="card">
        <h3>Username 3</h3>
        <h5>11:57 -26th jan</h5>
        <img src={cardimg4} alt="Quick Polls" />
        <p>Create polls in seconds and get instant votes.</p>
      </div>

      <div className="expbtn">
        {/* <button className='exp'>
         EXPLORE MORE →
        </button> */}

         <button
          className="exp"
          onClick={() =>
            document.getElementById("Poll").scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          EXPLORE MORE →
        </button>

      </div>


    </div>
  )
}

export default explore
