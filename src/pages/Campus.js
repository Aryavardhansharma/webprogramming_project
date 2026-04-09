import React from "react";
import "../styles/Campus.css";

function Campus() {
  return (
    <main className="campus-page">
      <div className="page-hero">
        <h1>Life at <span className="gold">VIT Vellore</span></h1>
        <p>A 372-acre green campus designed for learning, living, and thriving</p>
      </div>

      {/* Facilities */}
      <section className="section">
        <h2 className="section-title">Campus <span className="gold">Facilities</span></h2>
        <div className="research-grid">
          <div className="research-card card">
            <span className="research-card__icon">📚</span>
            <h4>Library</h4>
            <p>The Central Library has over 1 lakh books, journals, and digital resources available 24/7.</p>
          </div>
          <div className="research-card card">
            <span className="research-card__icon">🏋️</span>
            <h4>Sports Complex</h4>
            <p>Olympic-size swimming pool, gymnasium, cricket ground, basketball and tennis courts.</p>
          </div>
          <div className="research-card card">
            <span className="research-card__icon">🍽️</span>
            <h4>Food Court</h4>
            <p>Multiple food courts and mess facilities serving a variety of cuisines throughout the day.</p>
          </div>
          <div className="research-card card">
            <span className="research-card__icon">🏥</span>
            <h4>Medical Center</h4>
            <p>A fully equipped health centre with doctors, nurses, and ambulance services on campus.</p>
          </div>
        </div>
      </section>

      {/* Fests */}
      <section className="section">
        <h2 className="section-title">Festivals & <span className="gold">Events</span></h2>
        <div className="fests-grid">
          <div className="fest-card card">
            <div className="fest-card__body">
              <span className="fest-card__type">Cultural Fest</span>
              <h3>Riviera</h3>
              <p>One of India's largest cultural festivals. ISO certified and Guinness World Record holder. Music, dance, drama and competitions over 4 days.</p>
            </div>
          </div>
          <div className="fest-card card">
            <div className="fest-card__body">
              <span className="fest-card__type">Technical Fest</span>
              <h3>Gravitas</h3>
              <p>South India's biggest technical festival with robotics, hackathons, and workshops by global industry leaders.</p>
            </div>
          </div>
          <div className="fest-card card">
            <div className="fest-card__body">
              <span className="fest-card__type">Research Exhibition</span>
              <h3>GraVITas</h3>
              <p>National-level research paper presentation and project exhibition showcasing UG and PG innovation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hostels */}
      <section className="hostel-section">
        <div className="hostel-section__inner section">
          <div className="hostel-text">
            <h2>Student <span className="gold">Hostels</span></h2>
            <p>
              24 hostel blocks accommodating <strong>21,936 students</strong> — 18 blocks for boys,
              6 for girls. All hostels include high-speed Wi-Fi, gym, and 24/7 security.
            </p>
            <div className="hostel-stats">
              <div className="hostel-stat">
                <span>24</span>
                <small>Hostel Blocks</small>
              </div>
              <div className="hostel-stat">
                <span>21,936</span>
                <small>Students Housed</small>
              </div>
              <div className="hostel-stat">
                <span>Wi-Fi</span>
                <small>Throughout</small>
              </div>
              <div className="hostel-stat">
                <span>24/7</span>
                <small>Security</small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Campus;
