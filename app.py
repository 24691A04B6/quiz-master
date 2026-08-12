import os
import json
from flask import Flask, render_template, request, redirect, url_for, session, flash

app = Flask(__name__)
# Secret key for session management
app.secret_key = os.environ.get('SECRET_KEY', 'quizmaster_secret_key_2026_super_secure')

DATA_FILE = os.path.join(os.path.dirname(__file__), 'questions.json')


def load_questions_data():
    """
    Safely load categories and questions from JSON file.
    Handles missing file or JSON decoding errors gracefully.
    """
    if not os.path.exists(DATA_FILE):
        return {"categories": []}
    try:
        with open(DATA_FILE, 'r', encoding='utf-8') as f:
            data = json.load(f)
            return data
    except (json.JSONDecodeError, IOError) as e:
        print(f"Error reading JSON file: {e}")
        return {"categories": []}


def get_category_by_id(category_id):
    """
    Find and return a category dictionary by its unique string ID.
    """
    data = load_questions_data()
    for cat in data.get('categories', []):
        if cat['id'] == category_id:
            return cat
    return None


@app.route('/')
def index():
    """
    Home page route showcasing website name, description, categories preview, and CTA.
    """
    data = load_questions_data()
    categories = data.get('categories', [])
    return render_template('index.html', categories=categories)


@app.route('/categories')
def categories():
    """
    Category selection route displaying all available quiz categories with question counts.
    """
    data = load_questions_data()
    categories = data.get('categories', [])
    return render_template('categories.html', categories=categories)


@app.route('/quiz/<category_id>')
def quiz(category_id):
    """
    Interactive quiz page route for a chosen category.
    Prepares questions without exposing correct answers to template script.
    """
    category = get_category_by_id(category_id)
    if not category:
        flash(f"Category '{category_id}' was not found.", "danger")
        return redirect(url_for('categories'))

    # Prepare secure question list for frontend (without answer field)
    secure_questions = []
    for q in category.get('questions', []):
        secure_questions.append({
            'id': q['id'],
            'question': q['question'],
            'options': q['options']
        })

    return render_template(
        'quiz.html',
        category=category,
        questions=secure_questions,
        total_questions=len(secure_questions)
    )


@app.route('/submit', methods=['POST'])
def submit():
    """
    Handles quiz form submission, evaluates answers against JSON database server-side,
    calculates score metrics, and stores detailed results in session.
    """
    category_id = request.form.get('category_id')
    category = get_category_by_id(category_id)

    if not category:
        flash("Invalid category submission.", "danger")
        return redirect(url_for('categories'))

    questions = category.get('questions', [])
    total = len(questions)
    correct_count = 0
    wrong_count = 0
    unanswered_count = 0
    detailed_results = []

    for q in questions:
        q_id = str(q['id'])
        user_ans = request.form.get(f'question_{q_id}', '').strip()
        correct_ans = q['answer']

        if not user_ans:
            unanswered_count += 1
            is_correct = False
            status = 'unanswered'
            user_display_ans = 'Not Answered'
        elif user_ans == correct_ans:
            correct_count += 1
            is_correct = True
            status = 'correct'
            user_display_ans = user_ans
        else:
            wrong_count += 1
            is_correct = False
            status = 'wrong'
            user_display_ans = user_ans

        detailed_results.append({
            'id': q['id'],
            'question': q['question'],
            'options': q['options'],
            'user_answer': user_display_ans,
            'correct_answer': correct_ans,
            'is_correct': is_correct,
            'status': status
        })

    # Calculate statistics
    percentage = round((correct_count / total * 100), 1) if total > 0 else 0
    is_passed = percentage >= 60.0

    # Store result in session
    session['quiz_result'] = {
        'category_id': category['id'],
        'category_name': category['name'],
        'total': total,
        'correct': correct_count,
        'wrong': wrong_count,
        'unanswered': unanswered_count,
        'score': correct_count,
        'percentage': percentage,
        'status': 'PASSED' if is_passed else 'FAILED',
        'is_passed': is_passed,
        'detailed_results': detailed_results
    }

    return redirect(url_for('result'))


@app.route('/result')
def result():
    """
    Displays summary score card, breakdown statistics, and navigation options.
    """
    quiz_result = session.get('quiz_result')
    if not quiz_result:
        flash("No active quiz result found. Please start a quiz first.", "warning")
        return redirect(url_for('categories'))

    return render_template('result.html', result=quiz_result)


@app.route('/review')
def review():
    """
    Displays full question review showing selected choices vs correct answers.
    """
    quiz_result = session.get('quiz_result')
    if not quiz_result:
        flash("No active quiz result to review. Please complete a quiz first.", "warning")
        return redirect(url_for('categories'))

    return render_template('review.html', result=quiz_result)


if __name__ == '__main__':
    # Run dev server
    app.run(debug=True, host='127.0.0.1', port=5000)
