import React, { useState } from 'react'
import './Poll.css'

import poll_card from '../../assets/cardimg2.png'
import poll_like from '../../assets/cardlike.png'
import poll_dislike from '../../assets/thumbs-down.png'
import poll_comment from '../../assets/comment.png'
import poll_share from '../../assets/share.png'

const Poll = () => {

  // POPUP STATE
  const [showPopup, setShowPopup] = useState(false)

  // POLL IMAGE
  const [pollImage, setPollImage] = useState(null)

  // OPTIONS IMAGE ARRAY
  const [options, setOptions] = useState([
    { image: null },
    { image: null }
  ])

  // OPEN POPUP
  const openPopup = () => {
    setShowPopup(true)
  }

  // CLOSE POPUP
  const closePopup = () => {
    setShowPopup(false)
  }

  // POLL IMAGE UPLOAD
  const handlePollImage = (e) => {

    if (e.target.files[0]) {

      setPollImage(URL.createObjectURL(e.target.files[0]))

    }

  }

  // OPTION IMAGE UPLOAD
  const handleOptionImage = (e, index) => {

    const updated = [...options]

    if (e.target.files[0]) {

      updated[index].image =
        URL.createObjectURL(e.target.files[0])

    }

    setOptions(updated)

  }

  // ADD OPTION
  const addOption = () => {

    setOptions([...options, { image: null }])

  }

  // CREATE POLL BUTTON
  const createPoll = () => {

    console.log("Poll Image:", pollImage)

    console.log("Options:", options)

    closePopup()

  }

  return (

    <div className="Poll">

      <h1> Let's Poll</h1>


      {/* EXISTING CARDS - UNCHANGED */}


      <div className="poll-cards">

        <h4>whats your favourite color</h4>

        <div className="poll-button">

          <button className='poll_btn'>red</button>

          <button className='poll_btn'>blue</button>

          <button className='poll_btn'> green</button>

        </div>

        <div className='Reactions'>

          <button className="reac-btn">

            <div className="reac-icon"
              style={{ backgroundImage: `url(${poll_like})` }}
            />

          </button>

          <button className="reac-btn">

            <div className="reac-icon"
              style={{ backgroundImage: `url(${poll_dislike})` }}
            />

          </button>

          <button className="reac-btn">

            <div className="reac-icon"
              style={{ backgroundImage: `url(${poll_comment})` }}
            />

          </button>

          <button className="reac-btn">

            <div className="reac-icon"
              style={{ backgroundImage: `url(${poll_share})` }}
            />

          </button>

        </div>

      </div>


      {/* DUPLICATE CARDS (UNCHANGED) */}

      {[...Array(6)].map((_, index) => (

        <div className="poll-cards" key={index}>

          <h4>whats your favourite color</h4>

          <img src={poll_card} alt="" />

          <div className='Reactions'>

            <button className="reac-btn">

              <div className="reac-icon"
                style={{ backgroundImage: `url(${poll_like})` }}
              />

            </button>

            <button className="reac-btn">

              <div className="reac-icon"
                style={{ backgroundImage: `url(${poll_dislike})` }}
              />

            </button>

            <button className="reac-btn">

              <div className="reac-icon"
                style={{ backgroundImage: `url(${poll_comment})` }}
              />

            </button>

            <button className="reac-btn">

              <div className="reac-icon"
                style={{ backgroundImage: `url(${poll_share})` }}
              />

            </button>

          </div>

        </div>

      ))}



      {/* + BUTTON */}

      <div className="create-polls">

        <button
          className="create-poll"
          onClick={openPopup}
        >
          +
        </button>

      </div>



      {/* POPUP */}

      {showPopup && (

        <div
          className="overlay"
          onClick={closePopup}
        >

          <div
            className="popup"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <h2>Create Image Poll</h2>


            <label>Upload Poll Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handlePollImage}
            />

            {pollImage && (

              <img
                src={pollImage}
                className="preview-img"
                alt=""
              />

            )}


            <h3>Options</h3>


            {options.map((opt, index) => (

              <div key={index}>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    handleOptionImage(e, index)
                  }
                />

                {opt.image && (

                  <img
                    src={opt.image}
                    className="preview-option-img"
                    alt=""
                  />

                )}

              </div>

            ))}


            <button
              onClick={addOption}
              className="add-option-btn"
            >
              Add Option
            </button>


            <div className="popup-buttons">

              <button
                onClick={createPoll}
              >
                Create Poll
              </button>

              <button
                onClick={closePopup}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}


    </div>

  )

}

export default Poll
