# Video Script for Lesson 02: DOM Manipulation

## Introduction
- Welcome to Lesson 2 of the JavaScript Fundamentals module.
- In this lesson, we will explore the Document Object Model (DOM) and how to manipulate it using JavaScript.
- Understanding the DOM is crucial for creating interactive web applications.

## What is the DOM?
- The DOM is a programming interface for web documents.
- It represents the structure of a document as a tree of objects.
- Each element in the HTML document is represented as a node in the DOM tree.

## Why Manipulate the DOM?
- Manipulating the DOM allows us to dynamically change the content and structure of a web page.
- This is essential for creating interactive features like forms, animations, and user interfaces.

## Key Concepts
1. **Selecting Elements**
   - Use `document.getElementById()`, `document.querySelector()`, and other methods to select elements.
   - Example: `const header = document.getElementById('header');`

2. **Changing Content**
   - Modify the content of an element using `innerHTML` or `textContent`.
   - Example: `header.textContent = 'Welcome to DOM Manipulation!';`

3. **Changing Styles**
   - Use the `style` property to change CSS styles directly.
   - Example: `header.style.color = 'blue';`

4. **Adding and Removing Elements**
   - Create new elements with `document.createElement()`.
   - Append elements using `appendChild()` or `insertBefore()`.
   - Remove elements with `removeChild()`.
   - Example: 
     ```javascript
     const newElement = document.createElement('p');
     newElement.textContent = 'This is a new paragraph.';
     document.body.appendChild(newElement);
     ```

5. **Event Handling**
   - Add interactivity by responding to user events like clicks and key presses.
   - Use `addEventListener()` to attach event handlers.
   - Example: 
     ```javascript
     const button = document.querySelector('button');
     button.addEventListener('click', () => {
       alert('Button was clicked!');
     });
     ```

## Practical Exercise
- Now it's your turn! 
- Create a simple HTML page with a header, a button, and a paragraph.
- Use JavaScript to change the paragraph text when the button is clicked.
- Remember to use the techniques we just discussed!

## Conclusion
- In this lesson, we covered the basics of DOM manipulation.
- You learned how to select elements, change content and styles, add/remove elements, and handle events.
- Practice these concepts in your exercise, and you'll be well on your way to mastering JavaScript!

## Next Steps
- In the next lesson, we will dive deeper into asynchronous programming and APIs.
- Make sure to complete the exercise and review the key concepts before moving on.

Thank you for joining this lesson, and happy coding!