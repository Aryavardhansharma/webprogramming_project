import React, { Component } from "react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import "../styles/About.css";

class About extends Component {
  constructor(props) {
    super(props);
    this.state = { activeTab: "history" };
  }

  render() {
    const { activeTab } = this.state;

    return (
      <main className="about-page">
        <div className="page-hero">
          <h1>About <span className="gold">VIT Vellore</span></h1>
          <p>Over 40 years of excellence — transforming lives through world-class education</p>
        </div>

        {/* Overview — uses StatCard component with props */}
        <section className="section">
          <div className="overview-grid">
            <StatCard label="Founded" value="1984" />
            <StatCard label="Campus Size" value="372 acres" />
            <StatCard label="Students" value="35,000+" />
            <StatCard label="Faculty" value="3,200+" />
            <StatCard label="Type" value="Deemed University" />
            <StatCard label="Location" value="Vellore, Tamil Nadu" />
          </div>
        </section>

        {/* Tabs — class component state via this.setState */}
        <section className="section about-tabs-section">
          <div className="about-tabs">
            <button
              className={`about-tab ${activeTab === "history" ? "about-tab--active" : ""}`}
              onClick={() => this.setState({ activeTab: "history" })}
            >
              History
            </button>
            <button
              className={`about-tab ${activeTab === "rankings" ? "about-tab--active" : ""}`}
              onClick={() => this.setState({ activeTab: "rankings" })}
            >
              Rankings
            </button>
            <button
              className={`about-tab ${activeTab === "alumni" ? "about-tab--active" : ""}`}
              onClick={() => this.setState({ activeTab: "alumni" })}
            >
              Alumni
            </button>
          </div>

          {activeTab === "history" && (
            <div className="timeline">
              <div className="timeline-item left">
                <div className="timeline-content card">
                  <span className="timeline-year">1984</span>
                  <p>Founded as Vellore Engineering College by Dr. G. Viswanathan</p>
                </div>
              </div>
              <div className="timeline-item right">
                <div className="timeline-content card">
                  <span className="timeline-year">2001</span>
                  <p>Granted Deemed University status by UGC/MHRD</p>
                </div>
              </div>
              <div className="timeline-item left">
                <div className="timeline-content card">
                  <span className="timeline-year">2009</span>
                  <p>Introduced FFCS — Fully Flexible Credit System, a first in India</p>
                </div>
              </div>
              <div className="timeline-item right">
                <div className="timeline-content card">
                  <span className="timeline-year">2014</span>
                  <p>Received NAAC A++ accreditation for the first time</p>
                </div>
              </div>
              <div className="timeline-item left">
                <div className="timeline-content card">
                  <span className="timeline-year">2020</span>
                  <p>Declared Institution of Eminence by Government of India</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "rankings" && (
            <div className="rankings-table">
              <table>
                <thead>
                  <tr>
                    <th>Ranking Body</th>
                    <th>Rank</th>
                    <th>Category</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>NIRF 2024</td>
                    <td style={{ color: "#e63946", fontWeight: 800 }}>#21</td>
                    <td><span className="rank-badge">Overall India</span></td>
                  </tr>
                  <tr>
                    <td>QS World 2025</td>
                    <td style={{ color: "#2a9d8f", fontWeight: 800 }}>Top 800</td>
                    <td><span className="rank-badge">World University</span></td>
                  </tr>
                  <tr>
                    <td>NAAC</td>
                    <td style={{ color: "#f59e0b", fontWeight: 800 }}>A++</td>
                    <td><span className="rank-badge">Accreditation</span></td>
                  </tr>
                  <tr>
                    <td>NIRF Engineering</td>
                    <td style={{ color: "#457b9d", fontWeight: 800 }}>#14</td>
                    <td><span className="rank-badge">Engineering</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "alumni" && (
            <div className="alumni-grid">
              <div className="alumni-card card">
                <div className="alumni-card__body">
                  <h4>Sundar Pichai</h4>
                  <span className="alumni-card__role">CEO, Google / Alphabet</span>
                  <span className="alumni-card__degree">B.Tech Metallurgical Engineering, 1993</span>
                </div>
              </div>
              <div className="alumni-card card">
                <div className="alumni-card__body">
                  <h4>Padmasree Warrior</h4>
                  <span className="alumni-card__role">Former CTO, Cisco</span>
                  <span className="alumni-card__degree">B.Tech Chemical Engineering, 1982</span>
                </div>
              </div>
              <div className="alumni-card card">
                <div className="alumni-card__body">
                  <h4>Ananth Krishnan</h4>
                  <span className="alumni-card__role">CTO, Tata Consultancy Services</span>
                  <span className="alumni-card__degree">B.Tech, VIT Vellore</span>
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="about-cta">
          <h2>Become Part of the <span className="gold">VIT Legacy</span></h2>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
            <Link to="/admissions" className="btn btn--primary btn--lg">Apply Now</Link>
            <Link to="/academics" className="btn btn--outline btn--lg">Explore Programs</Link>
          </div>
        </section>
      </main>
    );
  }
}

export default About;
