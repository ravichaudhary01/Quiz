# React Simple Quiz App

A clean, responsive, and interactive quiz application built with React and styled with Tailwind CSS. This project provides a complete user flow from starting the quiz to reviewing detailed results.

## Features

-   **Responsive Design:** Fully functional and looks great on all screen sizes, from mobile phones to desktops.
-   **Interactive Navigation:** Users can navigate freely between questions using **Next**, **Previous**, and **Skip** buttons.
-   **State Management:** Tracks user answers for each question throughout the quiz.
-   **Detailed Score Review:** At the end of the quiz, users get a comprehensive breakdown of their performance, including:
    -   Final score and percentage.
    -   A list of every question.
    -   The answer they selected.
    -   The correct answer.
    -   A clear indicator for correct, incorrect, or skipped questions.
-   **Modern UI:** Clean and intuitive user interface built with Tailwind CSS.

-   LIVE DEMO :- https://quiz-orcin-five-15.vercel.app/


## Tech Stack

-   **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
-   **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

You need to have Node.js and npm (or yarn) installed on your system.
-   [Node.js](https://nodejs.org/) (which includes npm)

### Installation

1.  **Clone the repository:**
   https://github.com/ravichaudhary01/Quiz.git
   

2.  **Navigate to the project directory:**
    ```sh
    cd react-quiz-app
    ```

3.  **Install dependencies:**
    ```sh
    npm install
    ```
    or if you use yarn:
    ```sh
    yarn install
    ```

4.  **Run the development server:**
    ```sh
    npm start
    ```
    or
    ```sh
    yarn start
    ```

The application will now be running on `http://localhost:3000`.

## File Structure

The project follows a standard React application structure to keep the code organized and maintainable.

```
src/
├── components/         # Reusable React components
│   ├── Start.jsx
│   ├── Quiz.jsx
│   └── Results.jsx
│   └── HighScores.jsx
     
├── data/               # Static data like quiz questions
│   └── questions.js
├── App.jsx             # Main application component and state logic
└── index.css           # Global styles and Tailwind CSS directives
```

## How to Use

1.  Click the **"Start Quiz"** button on the welcome screen.
2.  Read each question and select an answer.
3.  Use the **Next** and **Previous** buttons to navigate.
4.  Use the **Skip** button to move to the next question without selecting an answer.
5.  After the last question, click **"Finish"** to see your results.
6.  On the results page, review your score and the detailed breakdown of your answers.
7.  Click **"Try Again"** to restart the quiz.

---
