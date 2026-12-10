import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("shows validation error when submitted with empty fields", () => {
  render(<BookingForm />);
  const submitButton = screen.getByRole("button", { name: /make your reservation/i });
  fireEvent.click(submitButton);
  expect(screen.getByRole("alert")).toHaveTextContent(/please enter your full name/i);
});

test("confirms booking when valid details are entered", () => {
  render(<BookingForm />);
  fireEvent.change(screen.getByLabelText(/full name/i), {
    target: { value: "Aarav Sharma" },
  });
  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: "aarav@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/choose date/i), {
    target: { value: "2026-12-20" },
  });

  fireEvent.click(screen.getByRole("button", { name: /make your reservation/i }));
  expect(screen.getByRole("status")).toHaveTextContent(/reservation confirmed for aarav sharma/i);
});