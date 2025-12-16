# University Course Management System

This project simulates a basic university grading system using JavaScript (ES6). It demonstrates the use of Asynchronous Callbacks, Classes, Object Property Descriptors (Immutability), and Higher-Order Array functions.

## File Organization
- **models.js**: Defines the `Student` class and enforces immutability on the student ID using `Object.defineProperty`.
- **database.js**: Simulates an asynchronous database operation using `setTimeout` and callbacks to fetch student data.
- **analytics.js**: Contains helper functions for data analysis (`calculateClassAverage`, `findTopStudent`, `filterStudents`).
- **main.js**: The entry point that orchestrates the data fetching, processing, and reporting.

## Challenges Faced
- **Immutability**: Ensuring the `id` property could not be changed required careful use of `Object.defineProperty` with `writable: false`.
- **Asynchronous Logic**: Handling the delay from the simulated database required structuring the main logic inside the callback function to ensure data was available before processing.

## How to Run
1. Ensure Node.js is installed.
2. Run the command: `node main.js`