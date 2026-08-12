# QuizMaster - Online Quiz & Practice Website

**QuizMaster** is a lightweight, responsive, and low-maintenance Online Quiz & Practice web application built with **Python (Flask)**, **HTML5**, **CSS3**, and **JavaScript**. 

Designed specifically as a college mini project, this application uses **JSON file storage** instead of a complex database system. It provides an intuitive interface for students and learners to attempt quizzes across multiple categories, view performance statistics, and review detailed answer solutions.

---

## 🌟 Key Features

1. **Category Showcase**:
   - Multiple quiz topics: Python Programming, Java Programming, General Knowledge, Quantitative Aptitude, and HTML & CSS.
   - Dynamic loading of categories and question counts directly from `questions.json`.

2. **Interactive Quiz Interface**:
   - Single-question step navigation (Next / Previous buttons).
   - Question Map Pills allowing direct jump to any question.
   - Real-time animated progress bar (% completed indicator).
   - Countdown timer with auto-submission upon expiry.
   - Confirmation warning modal preventing accidental submission of incomplete quizzes.

3. **Secure & Dynamic Evaluation**:
   - Answers are evaluated **server-side** on Python Flask backend to prevent client-side inspection.
   - Calculates score, percentage, correct, wrong, unanswered counts, and Pass/Fail status (>= 60% passes).

4. **Result Dashboard & Detailed Answer Review**:
   - Visual performance cards and percentage gauge.
   - Complete itemized answer review highlighting the user's selected choice vs the correct solution with green/red badges.

5. **Zero Database Overhead**:
   - Portable and easy to manage using pure `JSON` files.

---

## 🛠️ Technologies Used

- **Backend**: Python 3.x, Flask, Jinja2 Templates
- **Frontend**: HTML5, CSS3 (Vanilla CSS with Custom Variables & Glassmorphism design), JavaScript (ES6)
- **Data Storage**: JSON (`questions.json`)
- **Icons & Typography**: FontAwesome 6, Google Fonts (Inter & Outfit)

---

## 📁 Project Structure

```text
quiz_website/
│
├── app.py                  # Main Flask application backend & routing
├── questions.json          # JSON file storing all quiz categories & questions
├── requirements.txt        # Python package dependencies
├── README.md               # Documentation & setup guide
│
├── templates/              # Jinja2 HTML Templates
│   ├── base.html           # Master layout with navbar, flash messages, & footer
│   ├── index.html          # Homepage with hero section & category spotlight
│   ├── categories.html     # Category selection grid
│   ├── quiz.html           # Interactive step-by-step quiz template
│   ├── result.html         # Quiz score & performance dashboard
│   └── review.html         # Question-by-question answer review template
│
└── static/                 # Static Assets
    ├── css/
    │   └── style.css       # Custom modern CSS design system
    └── js/
        └── script.js       # Interactive quiz frontend logic & timer
```

---

## 🚀 Installation & Setup Instructions

Follow these step-by-step instructions to run the project locally on your machine.

### Prerequisites
Make sure you have **Python 3.8+** installed on your system. You can verify your Python installation by running:
```bash
python --version
```

### Step 1: Clone or Navigate to the Project Directory
```bash
cd C:\Users\thora\.gemini\antigravity\scratch\quiz_website
```

### Step 2: Create a Virtual Environment
Creation of a virtual environment isolates project dependencies:

- **Windows**:
  ```cmd
  python -m venv venv
  ```
- **macOS / Linux**:
  ```bash
  python3 -m venv venv
  ```

### Step 3: Activate the Virtual Environment

- **Windows (Command Prompt / PowerShell)**:
  ```cmd
  venv\Scripts\activate
  ```
- **macOS / Linux**:
  ```bash
  source venv/bin/activate
  ```

### Step 4: Install Dependencies
Install the required packages specified in `requirements.txt`:
```bash
pip install -r requirements.txt
```

### Step 5: Run the Flask Application
Start the local development server:
```bash
python app.py
```

### Step 6: Access the Web Application
Open your web browser and navigate to:
```text
http://127.0.0.1:5000
```

---

## ✍️ How to Add or Modify Questions

All quiz questions are stored inside `questions.json`. You do not need SQL or database commands to edit questions.

### Structure of a Question Object:
```json
{
  "id": 1,
  "question": "Which keyword is used to define a function in Python?",
  "options": [
    "function",
    "def",
    "fun",
    "define"
  ],
  "answer": "def"
}
```

### Adding a New Question to an Existing Category:
1. Open `questions.json` in any text editor.
2. Locate the desired category inside the `"categories"` list (e.g. `"id": "python"`).
3. Add a new object inside the `"questions"` array with a unique `id`, question string, 4 options, and the exact string matching the correct `"answer"`.
4. Save the file. The app updates automatically without requiring a database migration.

---

## 🏷️ How to Add a New Category

To add an entirely new quiz category (e.g., Data Structures):

1. Open `questions.json`.
2. Add a new category object inside `"categories"`:
   ```json
   {
     "id": "ds",
     "name": "Data Structures",
     "description": "Test your knowledge of arrays, linked lists, stacks, queues, and trees.",
     "icon": "fas fa-network-wired",
     "questions": [
       {
         "id": 1,
         "question": "Which data structure follows LIFO (Last In First Out)?",
         "options": ["Queue", "Stack", "Array", "Tree"],
         "answer": "Stack"
       }
     ]
   }
   ```
3. Save the file. Navigating to `/categories` on the website will automatically display the new category!

---

## 🌐 Deployment Instructions

### Deploying to Render.com (Recommended for Free Hosting)

1. Create a `Procfile` in the root folder with the following content:
   ```text
   web: gunicorn app:app
   ```
2. Add `gunicorn` to `requirements.txt`:
   ```text
   Flask>=2.0.0
   gunicorn>=20.1.0
   ```
3. Push the repository to GitHub.
4. Log into [Render.com](https://render.com/), click **New Web Service**, connect your GitHub repo, select **Python** environment, set build command to `pip install -r requirements.txt`, and start command to `gunicorn app:app`.

### Deploying to PythonAnywhere
1. Create a free account on [PythonAnywhere](https://www.pythonanywhere.com/).
2. Upload the `quiz_website/` project directory via Bash console or Git.
3. Set up a Python Virtualenv and configure the WSGI file to point to `app.py`.

---

## 🎓 College Mini Project Explanation Guide

If presenting this project to an examiner or instructor:
- **Architecture**: Explain that the application uses a classic MVC-like (Model-View-Controller) structure where `questions.json` acts as the data layer, `app.py` handles controller logic, and Jinja2 templates handle the views.
- **Security**: Highlight that question answers are checked server-side during the `/submit` route POST request, preventing tech-savvy users from viewing correct answers using browser developer tools during the test.
- **Maintainability**: Mention that avoiding heavy database servers (like MySQL or PostgreSQL) allows the project to run out-of-the-box on any computer with minimal configuration.
