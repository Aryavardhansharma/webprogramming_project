import React, { useState } from "react";
import "../styles/Admissions.css";

function Admissions() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <main className="admissions-page">
      <div className="page-hero">
        <h1>Admissions <span className="gold">2026</span></h1>
        <p>VITEEE 2026 — Applications close <strong>12 April 2026</strong></p>
      </div>

      {/* Key Dates */}
      <div className="dates-banner">
        <div className="date-banner-item">
          <span>📅 Application Deadline</span>
          <strong className="gold">12 April 2026</strong>
        </div>
        <div className="date-banner-item">
          <span>📝 Exam Dates</span>
          <strong className="gold">28 April – 3 May 2026</strong>
        </div>
        <div className="date-banner-item">
          <span>📊 Results</span>
          <strong>May 2026</strong>
        </div>
        <div className="date-banner-item">
          <span>🎓 Counselling</span>
          <strong>June 2026</strong>
        </div>
      </div>

      {/* Eligibility */}
      <section className="section eligibility-section">
        <h2 className="section-title">Eligibility <span className="gold">Criteria</span></h2>
        <div className="eligibility-grid">
          <div className="eligibility-item card">
            <span className="eligibility-num">01</span>
            <p>Must have passed or be appearing for Class 12 in 2026</p>
          </div>
          <div className="eligibility-item card">
            <span className="eligibility-num">02</span>
            <p>Minimum 60% aggregate in Physics, Chemistry and Mathematics/Biology</p>
          </div>
          <div className="eligibility-item card">
            <span className="eligibility-num">03</span>
            <p>Date of birth on or after 1 July 2004</p>
          </div>
          <div className="eligibility-item card">
            <span className="eligibility-num">04</span>
            <p>Minimum 50% individually in Mathematics or Biology</p>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="section">
        <h2 className="section-title">How to <span className="gold">Apply</span></h2>
        <div className="steps-grid">
          <div className="step-card card">
            <span className="step-num">01</span>
            <h4>Register Online</h4>
            <p>Visit viteee.vit.ac.in and create your account with personal and academic details.</p>
          </div>
          <div className="step-card card">
            <span className="step-num">02</span>
            <h4>Pay Application Fee</h4>
            <p>Pay the non-refundable fee of ₹1,350 via net banking, credit/debit card, or Paytm.</p>
          </div>
          <div className="step-card card">
            <span className="step-num">03</span>
            <h4>Choose Exam Slot</h4>
            <p>Select your preferred exam date and time slot from available options.</p>
          </div>
          <div className="step-card card">
            <span className="step-num">04</span>
            <h4>Download Hall Ticket</h4>
            <p>Print your hall ticket one week before the exam with a valid government photo ID.</p>
          </div>
          <div className="step-card card">
            <span className="step-num">05</span>
            <h4>Appear for VITEEE</h4>
            <p>Sit your Computer Based Test on your chosen date. Duration is 2.5 hours.</p>
          </div>
          <div className="step-card card">
            <span className="step-num">06</span>
            <h4>Counselling & Admission</h4>
            <p>Results by May 2026. Attend online counselling and complete admission formalities.</p>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <a
            href="https://viteee.vit.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--lg"
          >
            Apply at viteee.vit.ac.in ↗
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <h2 className="section-title">Frequently Asked <span className="gold">Questions</span></h2>
        <div className="faq-list">
          <div
            className={`faq-item card ${openFaq === 0 ? "faq-item--open" : ""}`}
            onClick={() => setOpenFaq(openFaq === 0 ? null : 0)}
          >
            <div className="faq-q">
              <span>What is the eligibility for VITEEE 2026?</span>
              <span className="faq-arrow">{openFaq === 0 ? "▲" : "▼"}</span>
            </div>
            {openFaq === 0 && <p className="faq-a">Must have passed or be appearing for Class 12 in 2026. Minimum 60% aggregate in PCM or PCB, and minimum 50% individually in Mathematics or Biology. Date of birth on or after 1 July 2004.</p>}
          </div>

          <div
            className={`faq-item card ${openFaq === 1 ? "faq-item--open" : ""}`}
            onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
          >
            <div className="faq-q">
              <span>Is VITEEE conducted online or offline?</span>
              <span className="faq-arrow">{openFaq === 1 ? "▲" : "▼"}</span>
            </div>
            {openFaq === 1 && <p className="faq-a">VITEEE is a Computer Based Test (CBT) conducted at test centres across India and select international locations. It is not a pen-and-paper exam.</p>}
          </div>

          <div
            className={`faq-item card ${openFaq === 2 ? "faq-item--open" : ""}`}
            onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
          >
            <div className="faq-q">
              <span>What is the marking scheme?</span>
              <span className="faq-arrow">{openFaq === 2 ? "▲" : "▼"}</span>
            </div>
            {openFaq === 2 && <p className="faq-a">+4 marks for a correct answer, −1 mark for each wrong answer, and 0 marks for unanswered questions.</p>}
          </div>

          <div
            className={`faq-item card ${openFaq === 3 ? "faq-item--open" : ""}`}
            onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
          >
            <div className="faq-q">
              <span>Does VIT offer scholarships?</span>
              <span className="faq-arrow">{openFaq === 3 ? "▲" : "▼"}</span>
            </div>
            {openFaq === 3 && <p className="faq-a">Yes. VIT offers merit-based scholarships, Chancellor's Scholarship for top VITEEE rankers (full tuition waiver), STARS scholarship, and sports scholarships.</p>}
          </div>

          <div
            className={`faq-item card ${openFaq === 4 ? "faq-item--open" : ""}`}
            onClick={() => setOpenFaq(openFaq === 4 ? null : 4)}
          >
            <div className="faq-q">
              <span>How many campuses can I choose?</span>
              <span className="faq-arrow">{openFaq === 4 ? "▲" : "▼"}</span>
            </div>
            {openFaq === 4 && <p className="faq-a">You can choose from VIT Vellore, VIT Chennai, VIT AP (Amaravati), and VIT Bhopal during the counselling process based on your VITEEE rank.</p>}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Admissions;
