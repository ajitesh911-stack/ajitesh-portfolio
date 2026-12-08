"use client";

import { FormEvent, useState } from "react";
import { bookingDays, bookingReference, slotsFor } from "@/lib/demo-data";

const services = [
  { name: "Consultation", minutes: 30, price: 0 },
  { name: "Physiotherapy", minutes: 45, price: 900 },
  { name: "Full check-up", minutes: 60, price: 1500 },
];

export function BookingDemo() {
  const [service, setService] = useState(services[1]);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [confirmed, setConfirmed] = useState("");
  const slots = slotsFor(day);

  function confirm(event: FormEvent) {
    event.preventDefault();
    if (!time || name.trim().length < 2) return;
    setConfirmed(bookingReference(service.name, bookingDays[day], time));
  }

  function reset() {
    setConfirmed("");
    setTime("");
    setName("");
  }

  if (confirmed) {
    return (
      <div className="demo booking-demo confirmed" role="status">
        <span className="tick" aria-hidden="true">✓</span>
        <h4>Booking confirmed</h4>
        <p>
          {name.trim()}, your {service.name.toLowerCase()} is booked for {bookingDays[day]} at {time}.
        </p>
        <code>{confirmed}</code>
        <button className="button secondary" type="button" onClick={reset}>Book another</button>
      </div>
    );
  }

  return (
    <form className="demo booking-demo" onSubmit={confirm}>
      <div className="demo-row">
        <div>
          <span className="muted small">Online booking</span>
          <strong className="block">CareWell Clinic</strong>
        </div>
        <span className="pill">Live slots</span>
      </div>
      <div className="service-list" role="radiogroup" aria-label="Service">
        {services.map((item) => (
          <button
            key={item.name}
            type="button"
            role="radio"
            aria-checked={service.name === item.name}
            onClick={() => setService(item)}
          >
            <strong>{item.name}</strong>
            <span>{item.minutes} min · {item.price ? `₹${item.price}` : "Free"}</span>
          </button>
        ))}
      </div>
      <div className="day-list" role="group" aria-label="Day">
        {bookingDays.map((label, index) => (
          <button key={label} type="button" aria-pressed={day === index} onClick={() => { setDay(index); setTime(""); }}>
            {label}
          </button>
        ))}
      </div>
      <div className="slot-list" role="group" aria-label="Time">
        {slots.map((slot) => (
          <button
            key={slot.time}
            type="button"
            disabled={slot.booked}
            aria-pressed={time === slot.time}
            onClick={() => setTime(slot.time)}
          >
            {slot.booked ? "Booked" : slot.time}
          </button>
        ))}
      </div>
      <label className="field">
        Your name
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Priya" required minLength={2} />
      </label>
      <button className="button primary full" type="submit" disabled={!time || name.trim().length < 2}>
        {time ? `Confirm ${bookingDays[day]} ${time}` : "Pick a time slot"}
      </button>
    </form>
  );
}
