# CSS Fundamentals: Lesson 01 - CSS Basics

## Introduction to CSS

Welcome to the first lesson of the CSS Fundamentals module! In this lesson, we will cover the basics of CSS (Cascading Style Sheets), which is essential for styling web pages. CSS allows you to control the layout, colors, fonts, and overall appearance of your HTML documents.

### Learning Objectives

By the end of this lesson, you will be able to:

1. Understand what CSS is and its role in web development.
2. Apply CSS styles to HTML elements using different methods.
3. Use selectors to target specific elements for styling.
4. Understand the box model and how it affects layout.

---

## I Do: Instructor-Led Demonstration

### What is CSS?

CSS stands for Cascading Style Sheets. It is a stylesheet language used to describe the presentation of a document written in HTML or XML. CSS enables you to separate content from design, making it easier to maintain and update your web pages.

### How to Include CSS in HTML

There are three primary ways to include CSS in your HTML:

1. **Inline CSS**: Using the `style` attribute directly within HTML elements.
   ```html
   <h1 style="color: blue;">Hello, World!</h1>
   ```

2. **Internal CSS**: Using a `<style>` tag within the `<head>` section of your HTML document.
   ```html
   <head>
       <style>
           h1 {
               color: blue;
           }
       </style>
   </head>
   ```

3. **External CSS**: Linking to an external CSS file using the `<link>` tag.
   ```html
   <head>
       <link rel="stylesheet" href="styles.css">
   </head>
   ```

### CSS Selectors

Selectors are patterns used to select the elements you want to style. Here are some common types of selectors:

- **Element Selector**: Selects all elements of a specific type.
  ```css
  p {
      color: red;
  }
  ```

- **Class Selector**: Selects elements with a specific class.
  ```css
  .my-class {
      font-size: 20px;
  }
  ```

- **ID Selector**: Selects a single element with a specific ID.
  ```css
  #my-id {
      background-color: yellow;
  }
  ```

### The Box Model

The box model is a fundamental concept in CSS that describes how elements are structured and how their dimensions are calculated. Each element is represented as a rectangular box, which consists of:

- **Content**: The actual content of the box (text, images, etc.).
- **Padding**: The space between the content and the border.
- **Border**: The line surrounding the padding (if any).
- **Margin**: The space outside the border, separating the element from others.

---

## You Do: Practical Exercise

### Task 1: Create a Simple HTML Page with CSS

1. Create a new HTML file named `index.html`.
2. Include a `<head>` section with a `<title>` and a link to an external CSS file named `styles.css`.
3. In the `<body>`, add the following elements:
   - A heading (`<h1>`) with the text "Welcome to CSS Basics".
   - A paragraph (`<p>`) with some sample text.
4. In the `styles.css` file, apply the following styles:
   - Set the background color of the body to light gray.
   - Change the color of the heading to dark blue.
   - Set the font size of the paragraph to 16px.

### Example Structure

**index.html**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Basics</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Welcome to CSS Basics</h1>
    <p>This is a simple paragraph to demonstrate CSS styling.</p>
</body>
</html>
```

**styles.css**
```css
body {
    background-color: lightgray;
}

h1 {
    color: darkblue;
}

p {
    font-size: 16px;
}
```

---

## Conclusion

In this lesson, you learned the basics of CSS, including how to include CSS in HTML, the different types of selectors, and the box model. Now it's your turn to practice what you've learned by creating a simple web page with CSS styles.

---

## Next Steps

Once you complete this exercise, move on to the next lesson where we will explore more advanced CSS concepts, including Flexbox and Grid layouts. Happy coding!