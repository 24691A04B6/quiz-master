/**
 * QuizMaster - Interactive Quiz Frontend Script
 * Handles question step navigation, option selection, timer countdown,
 * progress bar updating, and incomplete submission confirmation.
 */

document.addEventListener('DOMContentLoaded', () => {
    const quizForm = document.getElementById('quizForm');
    
    // Only execute quiz logic if on quiz page
    if (!quizForm) return;

    const questionSteps = document.querySelectorAll('.question-step');
    const totalQuestions = questionSteps.length;
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const progressText = document.getElementById('progressText');
    const progressPercent = document.getElementById('progressPercent');
    const progressBarFill = document.getElementById('progressBarFill');
    const qPills = document.querySelectorAll('.q-pill');
    
    // Modal elements
    const confirmModal = document.getElementById('confirmModal');
    const modalMessage = document.getElementById('modalMessage');
    const cancelModalBtn = document.getElementById('cancelModalBtn');
    const confirmSubmitBtn = document.getElementById('confirmSubmitBtn');

    let currentStep = 0;
    let allowSubmit = false;

    // --- Update View according to currentStep ---
    function updateStepView(stepIndex) {
        currentStep = stepIndex;

        // Toggle question visibility
        questionSteps.forEach((step, idx) => {
            step.classList.toggle('active-step', idx === currentStep);
        });

        // Update Buttons
        if (prevBtn) prevBtn.disabled = (currentStep === 0);
        
        if (currentStep === totalQuestions - 1) {
            if (nextBtn) nextBtn.style.display = 'none';
            if (submitBtn) submitBtn.style.display = 'inline-flex';
        } else {
            if (nextBtn) nextBtn.style.display = 'inline-flex';
            if (submitBtn) submitBtn.style.display = 'none';
        }

        // Update Question Map Pills
        qPills.forEach((pill, idx) => {
            pill.classList.toggle('active', idx === currentStep);
        });

        // Update Progress Bar
        const currentProgressNum = currentStep + 1;
        const percent = Math.round((currentProgressNum / totalQuestions) * 100);
        
        if (progressText) progressText.textContent = `Question ${currentProgressNum} of ${totalQuestions}`;
        if (progressPercent) progressPercent.textContent = `${percent}% Completed`;
        if (progressBarFill) progressBarFill.style.width = `${percent}%`;
    }

    // --- Highlight Pill if Question Answered ---
    function updateAnsweredPills() {
        questionSteps.forEach((step, idx) => {
            const hasChecked = step.querySelector('.option-radio:checked');
            if (qPills[idx]) {
                qPills[idx].classList.toggle('answered', !!hasChecked);
            }
        });
    }

    // --- Next / Prev Event Listeners ---
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentStep < totalQuestions - 1) {
                updateStepView(currentStep + 1);
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentStep > 0) {
                updateStepView(currentStep - 1);
            }
        });
    }

    // --- Question Pill Direct Click ---
    qPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            const targetIndex = parseInt(e.target.dataset.index, 10);
            if (!isNaN(targetIndex)) {
                updateStepView(targetIndex);
            }
        });
    });

    // --- Radio Option Change Listener ---
    const allOptions = document.querySelectorAll('.option-radio');
    allOptions.forEach(opt => {
        opt.addEventListener('change', () => {
            updateAnsweredPills();
        });
    });

    // --- Timer Countdown ---
    const timerDisplay = document.getElementById('timerDisplay');
    let timeRemainingSeconds = 10 * 60; // 10 minutes default

    function startTimer() {
        if (!timerDisplay) return;

        const timerInterval = setInterval(() => {
            timeRemainingSeconds--;

            const minutes = Math.floor(timeRemainingSeconds / 60);
            const seconds = timeRemainingSeconds % 60;

            const formattedMin = String(minutes).padStart(2, '0');
            const formattedSec = String(seconds).padStart(2, '0');

            timerDisplay.textContent = `${formattedMin}:${formattedSec}`;

            if (timeRemainingSeconds <= 60) {
                timerDisplay.parentElement.style.backgroundColor = 'var(--danger-light)';
                timerDisplay.parentElement.style.color = 'var(--danger-dark)';
            }

            if (timeRemainingSeconds <= 0) {
                clearInterval(timerInterval);
                alert('Time has expired! Submitting your quiz now.');
                allowSubmit = true;
                quizForm.submit();
            }
        }, 1000);
    }

    startTimer();

    // --- Quiz Submission & Incomplete Check ---
    quizForm.addEventListener('submit', (e) => {
        if (allowSubmit) return true;

        const answeredCount = document.querySelectorAll('.option-radio:checked').length;
        const unansweredCount = totalQuestions - answeredCount;

        if (unansweredCount > 0) {
            e.preventDefault(); // Stop submission
            if (modalMessage) {
                modalMessage.textContent = `You have ${unansweredCount} unanswered question(s) remaining! Are you sure you want to submit?`;
            }
            if (confirmModal) confirmModal.style.display = 'flex';
        }
    });

    if (cancelModalBtn) {
        cancelModalBtn.addEventListener('click', () => {
            if (confirmModal) confirmModal.style.display = 'none';
        });
    }

    if (confirmSubmitBtn) {
        confirmSubmitBtn.addEventListener('click', () => {
            allowSubmit = true;
            if (confirmModal) confirmModal.style.display = 'none';
            quizForm.submit();
        });
    }

    // Initial view update
    updateStepView(0);
    updateAnsweredPills();
});
