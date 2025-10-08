# Lesson 02: Semantic HTML

## Overview

In this lesson, we will explore the concept of semantic HTML, which is crucial for creating accessible and meaningful web pages. Semantic HTML refers to the use of HTML markup that conveys meaning about the content contained within it. This lesson will cover the importance of semantic elements, how to use them effectively, and the benefits they provide for both users and search engines.

## Learning Objectives

By the end of this lesson, you will be able to:

1. Understand the concept of semantic HTML and its importance.
2. Identify and use various semantic HTML elements.
3. Create a simple web page using semantic HTML to enhance accessibility and SEO.

## Key Concepts

### What is Semantic HTML?

Semantic HTML uses HTML tags that have a clear meaning and purpose. For example, instead of using generic `<div>` elements, semantic HTML encourages the use of specific tags like `<header>`, `<footer>`, `<article>`, and `<section>`. This not only helps developers understand the structure of the document but also aids assistive technologies in interpreting the content.

### Benefits of Semantic HTML

- **Accessibility**: Semantic elements provide context to screen readers, making it easier for visually impaired users to navigate the content.
- **SEO**: Search engines use semantic HTML to better understand the content of a page, which can improve search rankings.
- **Maintainability**: Using meaningful tags makes the code easier to read and maintain.

### Common Semantic Elements

- `<header>`: Represents introductory content or a set of navigational links.
- `<nav>`: Defines a set of navigation links.
- `<main>`: Represents the main content of the document.
- `<section>`: Defines a section in a document, typically with a heading.
- `<article>`: Represents a self-contained piece of content that could be distributed independently.
- `<footer>`: Represents the footer for a section or page.

## Practical Exercise

### Task: Create a Semantic HTML Page

1. **I Do**: Watch the video demonstration where I will create a simple web page using semantic HTML elements. Pay attention to how I structure the document and the elements I choose.

2. **You Do**: Now it's your turn! Follow the instructions below to create your own semantic HTML page.

### Instructions

1. Open your code editor and create a new HTML file named `semantic.html`.
2. Use the following structure to create your page:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Semantic HTML Example</title>
</head>
<body>
    <header>
        <h1>Welcome to My Semantic HTML Page</h1>
        <nav>
            <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>
    <main>
        <section id="about">
            <h2>About Us</h2>
            <p>This is a brief description of our company.</p>
        </section>
        <section id="services">
            <h2>Our Services</h2>
            <p>Details about the services we offer.</p>
        </section>
        <section id="contact">
            <h2>Contact Us</h2>
            <p>Information on how to reach us.</p>
        </section>
    </main>
    <footer>
        <p>&copy; 2025 My Company. All rights reserved.</p>
    </footer>
</body>
</html>
```

3. Save your file and open it in a web browser to see your semantic HTML page in action.

## Conclusion

In this lesson, you learned about the importance of semantic HTML and how to use various semantic elements to create a meaningful web page. Remember that using semantic HTML not only improves accessibility and SEO but also enhances the overall quality of your code. 

Next, we will dive into forms and accessibility in the following lesson. Happy coding!