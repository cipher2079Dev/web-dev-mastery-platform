# Optimization Challenge Instructions

## Objective
In this exercise, you will optimize a web page for performance. You will analyze the provided "before" version of the project and implement improvements to create a more efficient "after" version.

## Instructions

1. **Review the Current Implementation**:
   - Open the `before` folder and examine the `index.html`, `styles.css`, and `script.js` files.
   - Identify areas where performance can be improved, such as:
     - Unused CSS styles
     - Large image files
     - Inefficient JavaScript code
     - Blocking resources

2. **Implement Optimizations**:
   - **HTML**:
     - Minimize the use of `<link>` and `<script>` tags by combining CSS and JavaScript files where possible.
     - Use `async` or `defer` attributes for script tags to prevent blocking the rendering of the page.
   - **CSS**:
     - Remove any unused CSS rules.
     - Consider using CSS minification tools to reduce file size.
   - **JavaScript**:
     - Optimize any loops or functions that may be causing performance issues.
     - Use modern JavaScript features (like `let`, `const`, and arrow functions) for better performance and readability.
   - **Images**:
     - Replace large images with optimized versions (use tools like TinyPNG or ImageOptim).
     - Implement lazy loading for images to improve initial load time.

3. **Test Your Changes**:
   - After making your optimizations, open the `after` folder and compare the performance of the two versions using browser developer tools.
   - Check metrics such as load time, render time, and resource sizes.

4. **Document Your Process**:
   - Write a brief summary of the optimizations you implemented and the impact they had on performance.
   - Include any tools or techniques you used during the optimization process.

5. **Submit Your Work**:
   - Once you have completed the optimizations and documentation, submit your `after` version files along with your summary.

## Resources
- [Google PageSpeed Insights](https://developers.google.com/speed/pagespeed/insights/)
- [WebPageTest](https://www.webpagetest.org/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

Good luck, and remember that optimizing performance is key to providing a better user experience!