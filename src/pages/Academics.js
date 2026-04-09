import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Academics.css";

function Academics() {
  const [showAll, setShowAll] = useState(false);

  return (
    <main className="academics-page">
      <div className="page-hero">
        <h1>Academic <span className="gold">Programs</span></h1>
        <p>71 Undergraduate • 58 Postgraduate • 15 Integrated • 2 Research Programs</p>
      </div>

      {/* Program counts */}
      <section className="section prog-counts">
        <div className="prog-count-grid">
          <div className="prog-count card">
            <span className="prog-count__n">71</span>
            <span className="prog-count__l">Undergraduate Programs</span>
          </div>
          <div className="prog-count card">
            <span className="prog-count__n">58</span>
            <span className="prog-count__l">Postgraduate Programs</span>
          </div>
          <div className="prog-count card">
            <span className="prog-count__n">15</span>
            <span className="prog-count__l">Integrated Programs</span>
          </div>
          <div className="prog-count card">
            <span className="prog-count__n">2</span>
            <span className="prog-count__l">Research Programs</span>
          </div>
        </div>
      </section>

      {/* FFCS */}
      <section className="section ffcs-section">
        <div className="ffcs-inner">
          <div className="ffcs-text">
            <h2>Fully Flexible Credit System <span className="gold">(FFCS)</span></h2>
            <p>
              VIT pioneered FFCS in 2009 — one of the most student-centric academic models
              in India. Students design their own academic journey every semester.
            </p>
            <ul className="ffcs-list">
              <li><span className="star">★</span> Choose your own courses each semester</li>
              <li><span className="star">★</span> Pick preferred faculty for each subject</li>
              <li><span className="star">★</span> Select your own class schedule &amp; time slot</li>
              <li><span className="star">★</span> Flexible credit load per semester</li>
              <li><span className="star">★</span> Unique in India — pioneered by VIT in 2009</li>
            </ul>
          </div>
          <div className="ffcs-visual">
            <div className="ffcs-badge">
              <span>FFCS</span>
              <small>Pioneered by VIT in 2009</small>
            </div>
          </div>
        </div>
      </section>

      {/* B.Tech Programs */}
      <section className="section">
        <h2 className="section-title">B.Tech Programs at <span className="gold">Vellore Campus</span></h2>
        <div className="btech-grid">
          <div className="btech-card card"><span>🎓</span><p>B.Tech — Computer Science & Engineering</p></div>
          <div className="btech-card card"><span>🎓</span><p>B.Tech — Electronics & Communication Engineering</p></div>
          <div className="btech-card card"><span>🎓</span><p>B.Tech — Mechanical Engineering</p></div>
          <div className="btech-card card"><span>🎓</span><p>B.Tech — Civil Engineering</p></div>
          <div className="btech-card card"><span>🎓</span><p>B.Tech — Electrical & Electronics Engineering</p></div>
          <div className="btech-card card"><span>🎓</span><p>B.Tech — Information Technology</p></div>
          {showAll && (
            <>
              <div className="btech-card card"><span>🎓</span><p>B.Tech — Biotechnology</p></div>
              <div className="btech-card card"><span>🎓</span><p>B.Tech — Chemical Engineering</p></div>
              <div className="btech-card card"><span>🎓</span><p>B.Tech — Aerospace Engineering</p></div>
              <div className="btech-card card"><span>🎓</span><p>B.Tech — Automobile Engineering</p></div>
              <div className="btech-card card"><span>🎓</span><p>B.Tech — Biomedical Engineering</p></div>
              <div className="btech-card card"><span>🎓</span><p>B.Tech — Bioinformatics</p></div>
            </>
          )}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button className="btn btn--outline" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show Less" : "Show All Programs"}
          </button>
        </div>
      </section>

      {/* Research */}
      <section className="section research-note">
        <div className="research-note__inner card">
          <div>
            <h3>Research & PhD Programs</h3>
            <p>
              VIT published the highest number of research papers in India (2016–2020).
              90 faculty ranked in global top 2% scientists (Stanford, 2025).
            </p>
            <ul>
              <li>Full-time Ph.D. in Engineering, Management, Science, and Languages</li>
              <li>Direct Ph.D. in engineering disciplines</li>
              <li>Deep Tech PhD Program with Chancellor's Fellowship</li>
            </ul>
          </div>
          <Link to="/admissions" className="btn btn--primary">Apply for PhD / M.Tech</Link>
        </div>
      </section>
    </main>
  );
}

export default Academics;
