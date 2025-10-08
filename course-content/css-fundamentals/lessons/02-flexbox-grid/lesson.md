# Lesson 02: Flexbox and Grid

## Overview

In this lesson, we will explore two powerful CSS layout techniques: Flexbox and Grid. These tools allow you to create responsive and flexible layouts with ease. By the end of this lesson, you will understand how to implement both Flexbox and Grid in your web projects.

## Learning Objectives

- Understand the core concepts of Flexbox and Grid.
- Learn how to create responsive layouts using Flexbox.
- Learn how to create complex grid layouts using CSS Grid.
- Apply Flexbox and Grid in practical exercises.

## Lesson Structure

### 1. Introduction to Flexbox

- **What is Flexbox?**
  - A one-dimensional layout model that allows you to design a layout structure in a more efficient way.
  
- **Key Properties:**
  - `display: flex;`
  - `flex-direction`
  - `justify-content`
  - `align-items`
  - `flex-wrap`

- **Example:**
  ```css
  .flex-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
  }
  ```

### 2. Practical Exercise: Flexbox Challenge

- **Task:** Create a simple navigation bar using Flexbox.
- **Instructions:** 
  - Use the provided starter code in the `exercises/flexbox-challenge` folder.
  - Implement the layout using Flexbox properties.
  
### 3. Introduction to CSS Grid

- **What is CSS Grid?**
  - A two-dimensional layout system that allows you to create complex layouts with rows and columns.
  
- **Key Properties:**
  - `display: grid;`
  - `grid-template-columns`
  - `grid-template-rows`
  - `grid-area`
  - `gap`

- **Example:**
  ```css
  .grid-container {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
  }
  ```

### 4. Practical Exercise: Grid Challenge

- **Task:** Create a photo gallery layout using CSS Grid.
- **Instructions:** 
  - Use the provided starter code in the `exercises/grid-challenge` folder.
  - Implement the layout using Grid properties.

### 5. Conclusion

- Recap the key concepts of Flexbox and Grid.
- Discuss when to use Flexbox vs. Grid in your projects.

### 6. Additional Resources

- [CSS Tricks: A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [CSS Tricks: A Complete Guide to Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)

## Next Steps

After completing this lesson, proceed to Lesson 03: Responsive Design, where you will learn how to make your layouts adapt to different screen sizes.