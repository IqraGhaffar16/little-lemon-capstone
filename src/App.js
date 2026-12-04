import React, { useState } from "react";
import "./App.css";
import BookingForm from "./components/BookingForm";

// Main Little Lemon application component with semantic layout and reservation state
function App() {
  const [availableTimes] = useState(["17:00", "18:00", "19:00", "20:00", "21:00"]);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const handleBookingSubmit = (formData) => {
    setConfirmedBooking(formData);
  };

  return (
    <div className="app-wrapper">
      <header className="site-header">
        <div className="container header-content">
          <div className="brand-logo" aria-label="Little Lemon Home">
            <span className="lemon-icon" aria-hidden="true">🍋</span>
            <span>LITTLE LEMON</span>
          </div>
          <nav aria-label="Main Navigation">
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#reservations">Reservations</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="home">
        <section className="hero-section">
          <div className="container hero-content">
            <div className="hero-text">
              <h1>Little Lemon</h1>
              <h2>Chicago</h2>
              <p>
                We are a family-owned Mediterranean restaurant, focused on traditional
                recipes served with a modern twist. Reserve your table online in seconds.
              </p>
            </div>
          </div>
        </section>

        <section id="reservations" className="booking-section" aria-labelledby="booking-heading">
          <div className="container booking-container">
            <h2 id="booking-heading">Reserve a Table</h2>
            <p className="section-subtitle">
              Choose your preferred date, time, and party size below.
            </p>

            <BookingForm
              availableTimes={availableTimes}
              onSubmitForm={handleBookingSubmit}
            />

            {confirmedBooking && (
              <div className="confirmation-card" role="status" aria-live="polite">
                <h3>✅ Booking Confirmed!</h3>
                <p><strong>Date:</strong> {confirmedBooking.date}</p>
                <p><strong>Time:</strong> {confirmedBooking.time}</p>
                <p><strong>Guests:</strong> {confirmedBooking.guests}</p>
                <p><strong>Occasion:</strong> {confirmedBooking.occasion}</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer id="about" className="site-footer">
        <div className="container footer-content">
          <p>© {new Date().getFullYear()} Little Lemon Restaurant, Chicago. All rights reserved.</p>
          <p>Contact: reservations@littlelemon.com | (312) 555-0198</p>
        </div>
      </footer>
    </div>
  );
}

export default App;