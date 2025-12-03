import React, { useState } from "react";
import "./Laser.css"; // CSS file for styling

export default function Laser() {
  const [service, setService] = useState("");

  return (
    <div className="laser-container">

      {/* LEFT CONTENT */}
      <div className="laser-left">
        <h2>The Saviour Laser Treatment For Hair Removal</h2>

        <p>
          Traditional hair removal methods such as waxing, hair removal cream,
          and shaving are temporary and irritate the sensitive skin & might
          accelerate hair density soon. In fact, these methods result in more
          ingrown hair and tend to increase hair folliculitis.
        </p>

        <p>
          Folliculitis is a normal skin condition where hair follicles become
          inflamed. It may appear as tiny red bumps or whiteheads around the
          hair follicles. The disease can spread and turn into nonhealing,
          crusty sores. A bacterial or fungal infection usually causes it.
        </p>

        <p>
          The condition isn’t life-threatening but itchy, sore, and
          embarrassing, which turns out even more painful and troublesome in the
          case of facial hair. Further infections can cause permanent hair loss
          and scarring. The only way to fix all of this is to go Laser.
        </p>

        <h3>The Popular Laser Treatment For Hair Removal</h3>

        <p>
          Laser Treatment For Hair Removal is the desired treatment for people
          who have unwanted hair on their face or body. It’s practically safe
          and gentle enough for all skin types.
        </p>
        <img decoding="async" class="laser-img" src="https://mairawellness.com/wp-content/uploads/2025/07/laser-hair-removal-2.png" alt="laser hair removal (2)"/>

      </div>

      {/* RIGHT SIDEBAR */}
      <div className="laser-right">

        {/* CONTACT CARD */}
        <div className="contact-card">
          <h3>Have Any Question?</h3>
          <p>
            Get expert advice specifically to your skin, hair, and weight
            management concerns today.
          </p>

          <div className="contact-item">
            <span>📞</span> (+91) 9620762625
          </div>

          <div className="contact-item">
            <span>✉️</span> support@mairawellness.com
          </div>
        </div>

        {/* BOOK APPOINTMENT */}
        <div className="appointment-card">
          <h3>Book An Appointment</h3>

          <form className="appointment-wrapper">
            <input type="text" className="input-box" placeholder="Your Name" />
            <input type="email" className="input-box" placeholder="Email Address" />
            <input type="tel" className="input-box" placeholder="Phone Number" />

            <div className="row">
              <input type="date" className="input-box half" />
              <input type="time" className="input-box half" />
            </div>

            <div className="select-box-wrapper">
              <select
                className="input-box"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="">Select Service</option>
                <option value="Weight Loss">Weight Loss</option>
                <option value="Laser Treatment">Laser Treatment</option>
                <option value="Facial">Facial</option>
                <option value="Hair Removal">Hair Removal</option>
              </select>
            </div>

            <textarea className="input-box" placeholder="Your Message"></textarea>

            <button type="submit" className="submit-btn">Book An Appointment</button>
          </form>
        </div>
      </div>
    </div>
  );
}
