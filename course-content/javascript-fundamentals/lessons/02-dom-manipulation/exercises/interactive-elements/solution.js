// This file contains the solution for the interactive elements exercise in the DOM manipulation lesson.

// Select the button and the output div
const button = document.getElementById('interactive-button');
const output = document.getElementById('output-message');

// Add an event listener to the button
button.addEventListener('click', () => {
    // Change the output message when the button is clicked
    output.textContent = 'Button clicked! You have successfully manipulated the DOM.';
    output.style.color = 'green'; // Change text color to green
});