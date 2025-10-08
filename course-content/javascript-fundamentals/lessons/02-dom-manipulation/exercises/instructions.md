# Instructions for DOM Manipulation Exercise

## Objective
In this exercise, you will practice manipulating the Document Object Model (DOM) using JavaScript. You will learn how to select elements, modify their content and styles, and respond to user interactions.

## Exercise Overview
You will create a simple interactive web page that allows users to change the background color of the page and update the text displayed on the page through button clicks.

## Instructions

### Step 1: Set Up Your HTML
1. Open the `index.html` file located in the `interactive-elements` folder.
2. Review the existing HTML structure. You will find:
   - A heading (`<h1>`) that displays a welcome message.
   - A paragraph (`<p>`) that provides instructions.
   - Two buttons: one for changing the background color and another for updating the text.

### Step 2: Modify the JavaScript
1. Open the `script.js` file in the same folder.
2. Implement the following functionalities:
   - **Change Background Color**: Write a function that changes the background color of the page to a random color when the first button is clicked.
   - **Update Text**: Write a function that updates the text of the paragraph when the second button is clicked. You can prompt the user for new text using `prompt()`.

### Step 3: Style Your Page
1. Open the `styles.css` file in the same folder.
2. Add some basic styles to enhance the appearance of your page:
   - Center the heading and paragraph.
   - Style the buttons with padding, background color, and hover effects.

### Step 4: Test Your Work
1. Open the `index.html` file in your web browser.
2. Click the buttons to ensure that the background color changes and the text updates as expected.
3. Make sure to test different inputs for the text update functionality.

### Step 5: Submit Your Work
1. Once you have completed the exercise, save all your changes.
2. Review your code for any improvements or optimizations.
3. Submit your completed files for review.

## Hints
- Use `document.querySelector()` to select elements.
- Use `Math.random()` to generate random colors.
- Remember to use `addEventListener()` to handle button clicks.

Good luck, and have fun manipulating the DOM!