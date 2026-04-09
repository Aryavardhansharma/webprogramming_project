import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <main className="home-page">

      {/* Hero */}
      <section className="hero-vit">
        <div className="hero-vit__overlay" />
        <img
          src="https://vit.ac.in/wp-content/uploads/2023/11/004A8006_0-copy-768x512.webp"
          alt="VIT Vellore Campus"
          className="hero-vit__bg"
        />
        <div className="hero-vit__content">
          <div className="hero-vit__badge">Institution of Eminence — Govt. of India</div>
          <h1 className="hero-vit__title">
            Vellore Institute<br />of <span className="gold">Technology</span>
          </h1>
          <p className="hero-vit__sub">
            NAAC A++ (CGPA 3.66) &nbsp;•&nbsp; NIRF #21 &nbsp;•&nbsp; QS World Top 800<br />
            372-acre campus &nbsp;•&nbsp; 35,000+ students &nbsp;•&nbsp; Founded 1984
          </p>
          <div className="hero-vit__actions">
            <Link to="/admissions" className="btn btn--primary btn--lg">Apply via VITEEE 2026</Link>
            <Link to="/about" className="btn btn--outline btn--lg">Explore VIT</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="home-counters" id="stats-section">
        <div className="home-counters__grid">
          <div className="counter-item">
            <span className="counter-num">35,000+</span>
            <span className="counter-label">Students Enrolled</span>
          </div>
          <div className="counter-item">
            <span className="counter-num">71+</span>
            <span className="counter-label">UG Programs Offered</span>
          </div>
          <div className="counter-item">
            <span className="counter-num">868+</span>
            <span className="counter-label">Recruiting Companies</span>
          </div>
          <div className="counter-item">
            <span className="counter-num">90+</span>
            <span className="counter-label">Top 2% Scientists Globally</span>
          </div>
        </div>
      </section>

      {/* Rankings */}
      <section className="section home-rankings">
        <h2 className="section-title">Rankings</h2>
        <p className="section-sub">Consistently recognised by NIRF, QS, THE, and Shanghai ranking bodies</p>
        <div className="rankings-grid">
          <div className="rank-card card">
            <span className="rank-card__rank" style={{ color: "#e63946" }}>#21</span>
            <span className="rank-card__body">NIRF 2024</span>
            <span className="rank-card__cat">Overall India</span>
          </div>
          <div className="rank-card card">
            <span className="rank-card__rank" style={{ color: "#2a9d8f" }}>Top 800</span>
            <span className="rank-card__body">QS World 2025</span>
            <span className="rank-card__cat">World University</span>
          </div>
          <div className="rank-card card">
            <span className="rank-card__rank" style={{ color: "#e9c46a" }}>A++</span>
            <span className="rank-card__body">NAAC</span>
            <span className="rank-card__cat">Accreditation</span>
          </div>
          <div className="rank-card card">
            <span className="rank-card__rank" style={{ color: "#457b9d" }}>#14</span>
            <span className="rank-card__body">NIRF Engineering</span>
            <span className="rank-card__cat">Engineering</span>
          </div>
        </div>
      </section>

      {/* Research */}
      <section className="section home-research">
        <div className="home-research__header">
          <h2>Research & Innovation</h2>
          <p>90 faculty among top 2% scientists globally (Stanford, 2025) · Rs 100 million in funded research</p>
        </div>
        <div className="research-grid">
          <div className="research-card card">
            <span className="research-card__icon">🤖</span>
            <h4>Artificial Intelligence</h4>
            <p>AI, ML, and deep learning research labs with industry partnerships.</p>
          </div>
          <div className="research-card card">
            <span className="research-card__icon">🧬</span>
            <h4>Biotechnology</h4>
            <p>Cutting-edge research in genomics, proteomics, and drug discovery.</p>
          </div>
          <div className="research-card card">
            <span className="research-card__icon">⚡</span>
            <h4>Energy Systems</h4>
            <p>Renewable energy, smart grids, and sustainable power solutions.</p>
          </div>
          <div className="research-card card">
            <span className="research-card__icon">🚀</span>
            <h4>Aerospace</h4>
            <p>Collaborative projects with ISRO and defence organizations.</p>
          </div>
        </div>
      </section>

      {/* Placements */}
      <section className="home-placements">
        <div className="home-placements__inner">
          <div className="home-placements__text">
            <h2>Placements That <span className="gold">Define Careers</span></h2>
            <p>VIT sets placement records year after year. Limca Book of Records for the <strong>12th consecutive year</strong>.</p>
            <div className="placement-stats-grid">
              <div className="placement-stat">
                <span>14,044</span>
                <small>Total Offers</small>
              </div>
              <div className="placement-stat">
                <span>2,800+</span>
                <small>Dream Offers</small>
              </div>
              <div className="placement-stat">
                <span>868</span>
                <small>Companies</small>
              </div>
              <div className="placement-stat">
                <span>₹1.05 Cr</span>
                <small>Highest CTC</small>
              </div>
            </div>
            <Link to="/academics" className="btn btn--primary" style={{ marginTop: 28, display: "inline-flex" }}>
              View Academic Programs
            </Link>
          </div>
          <div className="home-placements__companies">
            <h4>Top Recruiters</h4>
            <div className="recruiter-tags">
              <span className="recruiter-tag">Google</span>
              <span className="recruiter-tag">Microsoft</span>
              <span className="recruiter-tag">Amazon</span>
              <span className="recruiter-tag">Deloitte</span>
              <span className="recruiter-tag">Infosys</span>
              <span className="recruiter-tag">TCS</span>
              <span className="recruiter-tag">Wipro</span>
              <span className="recruiter-tag">Cognizant</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <h2>Join <span className="gold">VIT Vellore</span> — Apply for 2026</h2>
        <p>VITEEE 2026 applications close <strong>12 April 2026</strong>. Exam: 28 April – 3 May 2026.</p>
        <div className="home-cta__actions">
          <a href="https://viteee.vit.ac.in" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
            Apply at viteee.vit.ac.in
          </a>
          <Link to="/admissions" className="btn btn--outline btn--lg">View VITEEE Details</Link>
        </div>
      </section>

    </main>
  );
}

export default Home;
