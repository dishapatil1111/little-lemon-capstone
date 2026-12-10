import React, { useState } from "react";

export default function BookingForm({ onBookingSubmit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState("Birthday");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(false);

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!date) {
      setError("Please select a reservation date.");
      return;
    }
    if (guests < 1 || guests > 10) {
      setError("Guests must be between 1 and 10.");
      return;
    }

    setError("");
    setSubmitted(true);
    if (onBookingSubmit) {
      onBookingSubmit({ name, email, date, time, guests, occasion });
    }
  };

  return (
    <section aria-labelledby="booking-heading">
      <h2 id="booking-heading">Reserve a Table at Little Lemon</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="guest-name">Full Name</label>
          <input
            id="guest-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="guest-email">Email</label>
          <input
            id="guest-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="res-date">Choose date</label>
          <input
            id="res-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="res-time">Choose time</label>
          <select
            id="res-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          >
            <option value="17:00">17:00</option>
            <option value="18:00">18:00</option>
            <option value="19:00">19:00</option>
            <option value="20:00">20:00</option>
            <option value="21:00">21:00</option>
          </select>
        </div>

        <div>
          <label htmlFor="guests">Number of guests</label>
          <input
            id="guests"
            type="number"
            min="1"
            max="10"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          />
        </div>

        <div>
          <label htmlFor="occasion">Occasion</label>
          <select
            id="occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
          >
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button type="submit">Make Your reservation</button>
      </form>

      {error && (
        <p role="alert" style={{ color: "red" }}>
          {error}
        </p>
      )}

      {submitted && (
        <p role="status" style={{ color: "green" }}>
          Reservation confirmed for {name} on {date} at {time}!
        </p>
      )}
    </section>
  );
}