import React, { useState } from "react";

// BookingForm component handles table reservation inputs, validation, and submission
function BookingForm({ availableTimes = ["17:00", "18:00", "19:00", "20:00", "21:00"], onSubmitForm }) {
  const today = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState("");
  const [time, setTime] = useState(availableTimes[0] || "17:00");
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState("Birthday");
  const [errors, setErrors] = useState({});

  // Validate form fields and handle edge cases
  const validate = () => {
    const newErrors = {};
    if (!date) {
      newErrors.date = "Please select a reservation date.";
    } else if (date < today) {
      newErrors.date = "Reservation date cannot be in the past.";
    }

    if (!time) {
      newErrors.time = "Please choose a time slot.";
    }

    const guestCount = Number(guests);
    if (!guestCount || guestCount < 1 || guestCount > 10) {
      newErrors.guests = "Number of guests must be between 1 and 10.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const reservationData = {
      date,
      time,
      guests: Number(guests),
      occasion,
    };

    if (onSubmitForm) {
      onSubmitForm(reservationData);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-label="Table Reservation Form" noValidate>
      <div className="form-group">
        <label htmlFor="res-date">Choose date *</label>
        <input
          type="date"
          id="res-date"
          value={date}
          min={today}
          onChange={(e) => setDate(e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.date)}
          required
        />
        {errors.date && <span className="error-msg" role="alert">{errors.date}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose time *</label>
        <select
          id="res-time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          aria-required="true"
          required
        >
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {errors.time && <span className="error-msg" role="alert">{errors.time}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of guests *</label>
        <input
          type="number"
          id="guests"
          min="1"
          max="10"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.guests)}
          required
        />
        {errors.guests && <span className="error-msg" role="alert">{errors.guests}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Casual Dinner">Casual Dinner</option>
        </select>
      </div>

      <button type="submit" className="submit-btn" aria-label="On Click">
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;