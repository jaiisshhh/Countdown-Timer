/**
 * Countdown Timer Application
 * * This script handles the logic for a countdown timer, including:
 * - Getting user input for a target date and time.
 * - Calculating the remaining time.
 * - Updating the display every second.
 * - Playing a sound and showing an animation when the timer finishes.
 * - Adding a "ticking" animation to the seconds display.
 */

"use strict";

// Wait for the DOM to be fully loaded before attaching event listeners
document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Get DOM Element References ---

  // Input fields
  const dateInput = document.getElementById("date-input");
  const timeInput = document.getElementById("time-input");

  // Button
  const startButton = document.getElementById("start-button");

  // Display areas
  const timerDisplay = document.getElementById("timer-display");
  const messageEl = document.getElementById("message");
  const container = document.querySelector(".container"); // For the flash animation

  // Individual timer number displays
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  // --- 2. Global Variables ---

  // Holds the ID of the setInterval function so we can stop it later
  let timerInterval = null;

  // (Optional Enhancement) Create an Audio object for the alarm sound.
  // **You must have an 'alarm.mp3' file in the same folder for this to work.**
  const alarmSound = new Audio("alarm.mp3");

  // --- 3. Helper Functions ---

  /**
   * Formats a time number to always be two digits.
   * e.g., formatTime(7) will return "07".
   * @param {number} time - The time unit (e.g., seconds, minutes).
   * @returns {string} - The formatted two-digit time string.
   */
  function formatTime(time) {
    return time < 10 ? `0${time}` : time;
  }

  /**
   * The main function that updates the countdown every second.
   * @param {Date} targetDate - The future date and time object to count down to.
   */
  function updateTimer(targetDate) {
    // Get the current time as a timestamp (in milliseconds)
    const now = new Date().getTime();

    // Calculate the difference in milliseconds
    const distance = targetDate.getTime() - now;

    // --- A. Timer Finished Logic ---
    if (distance < 0) {
      clearInterval(timerInterval); // Stop the timer

      // Hide the timer display and show the finished message
      timerDisplay.style.display = "none";
      messageEl.textContent = "Countdown Finished!";
      messageEl.style.display = "block";

      // (Optional Enhancement) Play sound and add visual effect
      alarmSound.play();
      container.classList.add("finished");

      // (Optional Enhancement) Remove the visual effect class after 3s
      // This matches the 3-iteration, 1s-duration animation in the CSS
      setTimeout(() => {
        container.classList.remove("finished");
      }, 3000);

      return; // Exit the function
    }

    // --- B. Timer Running Logic ---

    // Calculate days, hours, minutes, and seconds from the 'distance'
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // (Optional Enhancement) Trigger the "ticking" animation on the seconds element
    // We remove the class and add it back to re-trigger the animation
    secondsEl.classList.remove("ticking");
    // A tiny delay is needed to force the browser to recognize the class change
    void secondsEl.offsetWidth; // This is a trick to force browser reflow
    secondsEl.classList.add("ticking");

    // Update the HTML with the calculated, formatted values
    daysEl.textContent = formatTime(days);
    hoursEl.textContent = formatTime(hours);
    minutesEl.textContent = formatTime(minutes);
    secondsEl.textContent = formatTime(seconds);
  }

  // --- 4. Event Listener ---

  /**
   * Handles the 'click' event on the "Start" button.
   */
  startButton.addEventListener("click", () => {
    const dateValue = dateInput.value;
    const timeValue = timeInput.value;

    // --- A. Validation ---
    if (!dateValue || !timeValue) {
      alert("Please select a valid date and time.");
      return;
    }

    // Combine the user's date and time input into a single string
    const targetDateTimeString = `${dateValue}T${timeValue}`;
    const targetDate = new Date(targetDateTimeString);

    // Check if the selected date is in the past
    if (targetDate.getTime() < new Date().getTime()) {
      alert("Please select a date and time in the future.");
      return;
    }

    // --- B. Start Timer ---

    // Clear any previously running timer
    if (timerInterval) {
      clearInterval(timerInterval);
    }

    // Reset the UI: show timer, hide message, remove 'finished' class
    messageEl.style.display = "none";
    timerDisplay.style.display = "flex";
    container.classList.remove("finished");

    // Call updateTimer immediately to show the initial time
    // This prevents the 1-second delay before the timer first appears
    updateTimer(targetDate);

    // Start the timer, calling updateTimer every 1000ms (1 second)
    timerInterval = setInterval(() => updateTimer(targetDate), 1000);
  });
});
