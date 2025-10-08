// This file contains the JavaScript code for interactive elements in the DOM manipulation exercise.

// Function to change the background color of the page
function changeBackgroundColor(color) {
    document.body.style.backgroundColor = color;
}

// Function to display an alert message
function showAlert() {
    alert("Button clicked! You are learning DOM manipulation.");
}

// Function to toggle the visibility of an element
function toggleVisibility(elementId) {
    const element = document.getElementById(elementId);
    if (element.style.display === "none") {
        element.style.display = "block";
    } else {
        element.style.display = "none";
    }
}

// Event listeners for interactive elements
document.getElementById("colorButton").addEventListener("click", function() {
    changeBackgroundColor("lightblue");
});

document.getElementById("alertButton").addEventListener("click", showAlert);

document.getElementById("toggleButton").addEventListener("click", function() {
    toggleVisibility("toggleElement");
});