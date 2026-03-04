# Mock Test Simulator

A browser-based exam simulator built with **HTML, CSS, and JavaScript** that mimics the experience of solving a timed competitive exam.

The project allows users to attempt **30 randomized questions**, track progress through the exam, submit responses, and analyze performance through **visual statistics and detailed answer reviews**.

---

# Project Overview

This project simulates the workflow of a **real competitive exam interface** similar to NIMCET or other computer-based tests.

Users can:

* Attempt a **timed quiz**
* Navigate between questions
* Select and update answers
* Submit the exam
* View performance statistics through a **pie chart**
* Review answers with explanations

The goal of this project is to demonstrate:

* **DOM manipulation**
* **State management in vanilla JavaScript**
* **Interactive UI behavior**
* **Data-driven UI rendering**
* **Basic exam system logic**

---

# Problem Statement

Many beginner web development projects focus on static or simplistic quizzes that reveal answers immediately.

However, real exam systems:

* Do **not reveal answers during the test**
* Allow **navigation between questions**
* Track **user selections**
* Provide **post-exam analysis**

This project recreates those mechanics using **pure front-end technologies**.

---

# Solution Approach

The application uses **JavaScript-driven state management** to control:

* Current question index
* User answer selections
* Countdown timer
* Exam submission state
* Result analytics
* Review interface

All questions are stored as structured JavaScript objects, making the system **easy to extend or modify**.

---

# Key Features

### Exam Mode

* 30-question mock test
* Realistic exam navigation
* Answer selection without revealing correctness

### Timer System

* Countdown timer during the exam
* Auto submission when time expires

### Question Navigation

* Next / Previous question navigation
* Selected answers remain saved

### Result Visualization

* Post-exam **pie chart** analysis
* Displays correct vs incorrect attempts

### Review Mode

After submission users can:

* Review each question
* Compare selected answers with correct answers
* Read detailed explanations

### Dark Mode

Optional **dark theme toggle** for better UI experience.

---

# Tech Stack

| Technology           | Purpose              |
| -------------------- | -------------------- |
| **HTML5**            | Page structure       |
| **CSS3**             | Styling and layout   |
| **JavaScript (ES6)** | Application logic    |
| **Chart.js**         | Result visualization |

---

# Project Architecture

The project follows a simple **component-like structure using DOM manipulation**.

```
User Interface
      │
      ▼
Question Rendering
      │
      ▼
User Interaction
(Select Answer / Navigate)
      │
      ▼
State Management
(currentQuestion, answers)
      │
      ▼
Exam Submission
      │
      ▼
Result Analysis
(Chart.js)
      │
      ▼
Answer Review
```

---

# Folder Structure

```
quiz-exam-simulator
│
├── index.html
├── style.css
├── script.js
├── demo.mp4
└── README.md
```

# Usage

1️⃣ Start the mock exam

2️⃣ Select answers for each question

3️⃣ Navigate using **Next / Previous buttons**

4️⃣ Click **Submit Exam**

5️⃣ View your performance statistics

6️⃣ Click **Review Answers** to analyze your mistakes

---

# Example Result Output

After submission, users will see a pie chart like:

```
Correct Answers: 18
Wrong Answers: 12
```

This provides a quick visual overview of exam performance.

---

# Challenges & Learnings

### Managing Application State

Maintaining the selected answers and current question required a structured state approach.

### Avoiding Immediate Answer Reveal

Ensuring answers remained hidden until submission required separating:

* selection logic
* result evaluation logic

### Dynamic UI Updates

The interface dynamically updates using DOM rendering functions without using frameworks.

---
# Project Demo
Click the video below to watch the video 
https://github.com/vsbeginner/Mock-Test-Simulator-/raw/main/demo.mp4

# Future Improvements

Potential upgrades to make the simulator more realistic:

* Question palette navigation (1–30 grid)
* Mark questions for review
* Negative marking system
* Section-based exams
* Performance analytics per subject
* Backend integration for persistent scores
* Authentication system for users

---

# Author

**Vinayak Sharma**

GitHub:
https://github.com/vsbeginner

LinkedIn:
https://www.linkedin.com/in/vinayak-sharma-24a8aa384/

---

