// This file contains the JavaScript code for the example solution of the capstone project in the advanced concepts module. 

// Initialize the application
document.addEventListener("DOMContentLoaded", function() {
    // Set up event listeners
    setupEventListeners();
});

// Function to set up event listeners
function setupEventListeners() {
    const form = document.getElementById("contact-form");
    form.addEventListener("submit", handleFormSubmit);
}

// Function to handle form submission
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent default form submission

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    // Validate form data
    if (validateFormData(data)) {
        // Process the form data (e.g., send to server)
        console.log("Form submitted successfully:", data);
        displaySuccessMessage();
    } else {
        displayErrorMessage();
    }
}

// Function to validate form data
function validateFormData(data) {
    // Simple validation logic
    return data.name && data.email && data.message;
}

// Function to display success message
function displaySuccessMessage() {
    const messageContainer = document.getElementById("message-container");
    messageContainer.innerHTML = "<p>Thank you for your message!</p>";
    messageContainer.classList.add("success");
}

// Function to display error message
function displayErrorMessage() {
    const messageContainer = document.getElementById("message-container");
    messageContainer.innerHTML = "<p>Please fill in all fields.</p>";
    messageContainer.classList.add("error");
}