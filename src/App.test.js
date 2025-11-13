import { render, screen } from "@testing-library/react";
import App from "./App";
import { initializeTimes, updateTimes } from "./App";

test("Renders the Booking Page heading", () => {
  render(<App />);
  const headingElement = screen.getByText(/Welcome to Little Lemon/i);
  expect(headingElement).toBeInTheDocument();
});
