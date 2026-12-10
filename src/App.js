import React, { useState } from "react";
import BookingForm from "./BookingForm";
import "./App.css";

export default function App() {
  const [bookings, setBookings] = useState([]);

  const handleBookingSubmit = (newBooking) => {
    setBookings((prev) => [...prev, newBooking]);
  };

  return (
    <div className="app-container">
      <header className="site-header">
        <h1>Little Lemon</h1>
        <p>Fresh Mediterranean dining in a warm, welcoming space.</p>
      </header>

      <main className="main-content">
        <BookingForm onBookingSubmit={handleBookingSubmit} />

        {bookings.length > 0 && (
          <section aria-label="Recent Reservations" className="bookings-list">
            <h3>Confirmed Bookings</h3>
            <ul>
              {bookings.map((item, index) => (
                <li key={index}>
                  {item.name} — {item.date} at {item.time} ({item.guests} guests)
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <p>© Little Lemon Restaurant</p>
      </footer>
    </div>
  );
}