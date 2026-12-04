import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./components/BookingForm";

describe("BookingForm Component", () => {
  test("renders reservation form labels and submit button", () => {
    render(<BookingForm availableTimes={["17:00", "18:00", "19:00"]} onSubmitForm={jest.fn()} />);

    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /on click/i })).toBeInTheDocument();
  });

  test("shows validation error when submitting without a date", () => {
    const mockSubmit = jest.fn();
    render(<BookingForm availableTimes={["17:00", "18:00"]} onSubmitForm={mockSubmit} />);

    fireEvent.click(screen.getByRole("button", { name: /on click/i }));

    expect(screen.getByText(/please select a reservation date/i)).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  test("submits valid reservation data when inputs are valid", () => {
    const mockSubmit = jest.fn();
    render(<BookingForm availableTimes={["17:00", "18:00", "20:00"]} onSubmitForm={mockSubmit} />);

    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: "2026-12-12" } });
    fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: "20:00" } });
    fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: "4" } });
    fireEvent.change(screen.getByLabelText(/occasion/i), { target: { value: "Anniversary" } });

    fireEvent.click(screen.getByRole("button", { name: /on click/i }));

    expect(mockSubmit).toHaveBeenCalledWith({
      date: "2026-12-12",
      time: "20:00",
      guests: 4,
      occasion: "Anniversary",
    });
  });
});