import React, { useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="contact-success">
        <h2>Message sent!</h2>
        <p>Thank you, <strong>{name}</strong>! VIT will get back to you at {email} within 2 working days.</p>
        <button
          className="btn btn--primary"
          onClick={() => { setName(""); setEmail(""); setMessage(""); setSubmitted(false); }}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <main className="contact-page">
      <div className="page-hero">
        <h1>Contact <span className="gold">VIT Vellore</span></h1>
        <p>Reach out for admissions, academics, campus visits, or any inquiry</p>
      </div>

      <div className="contact-page__layout section">

        {/* Contact Info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <div className="contact-info__items">
            <div className="contact-info__item">
              <div>
                <strong>Address</strong>
                <p>Vellore Institute of Technology, Vellore, Tamil Nadu – 632014</p>
              </div>
            </div>
            <div className="contact-info__item">
              <div>
                <strong>Phone</strong>
                <p>+91-416-220-2020</p>
              </div>
            </div>
            <div className="contact-info__item">
              <div>
                <strong>Email</strong>
                <p>admissions@vit.ac.in</p>
              </div>
            </div>
            <div className="contact-info__item">
              <div>
                <strong>Website</strong>
                <p>www.vit.ac.in</p>
              </div>
            </div>
            <div className="contact-info__item">
              <div>
                <strong>Office Hours</strong>
                <p>Mon–Fri, 9:00 AM – 5:00 PM IST</p>
              </div>
            </div>
          </div>

          <div className="map-embed">
            <iframe
              title="VIT Vellore Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.4487490967944!2d79.15256047484224!3d12.96913288733505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad38ec5a4e0e71%3A0x2a9e2a2a3ef20ea3!2sVellore%20Institute%20of%20Technology%20(VIT)!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
              width="100%"
              height="240"
              style={{ border: 0, borderRadius: 12 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send a Message</h3>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
            />
          </div>

          <div className="form-group">
            <label>Your Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              placeholder="How can we help you?"
            />
          </div>

          <button type="submit" className="btn btn--primary btn--full">
            Send Message
          </button>
        </form>

      </div>
    </main>
  );
}

export default Contact;
