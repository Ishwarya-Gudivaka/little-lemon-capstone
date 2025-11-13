import BookingForm from "../components/BookingForm";

export default function BookingPage({ availableTimes, dispatch }) {
  return (
    <div>
      <h1>Book a Table</h1>
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
    </div>
  );
}
