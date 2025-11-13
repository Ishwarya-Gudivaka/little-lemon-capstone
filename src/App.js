import React, { useReducer } from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import BookingPage from "./pages/BookingPage";
import ConfirmedBooking from "./pages/ConfirmedBooking";

import { fetchAPI, submitAPI } from "./utils/api";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function updateTimes(state, action) {
  if (action.type === "update_times") {
    return fetchAPI(action.date);
  }
  return state;
}

function initializeTimes() {
  return fetchAPI(new Date());
}

function App() {
  const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes());

  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/booking"
          element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} />}
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
