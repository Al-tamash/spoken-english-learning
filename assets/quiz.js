document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.quiz-step');
  const progressBarFill = document.querySelector('.quiz-progress-fill');
  const scoreDisplay = document.querySelector('.quiz-score-display');
  const totalQuestionsDisplay = document.querySelector('.quiz-total-questions-display');
  const feedbackHeading = document.querySelector('.quiz-feedback-heading');
  
  if (steps.length === 0) return;

  let currentStepIndex = 0;
  let score = 0;
  
  // Set total count in final screen
  if (totalQuestionsDisplay) {
    // Exclude results card from questions count
    const totalQuestions = Array.from(steps).filter(step => !step.classList.contains('quiz-results-card')).length;
    totalQuestionsDisplay.textContent = totalQuestions;
  }

  function updateProgressBar() {
    if (!progressBarFill) return;
    const questionsCount = Array.from(steps).filter(step => !step.classList.contains('quiz-results-card')).length;
    // Calculate progress based on how many questions completed
    const progress = (currentStepIndex / questionsCount) * 100;
    progressBarFill.style.width = `${Math.min(progress, 100)}%`;
  }

  function showStep(index) {
    steps.forEach((step, idx) => {
      if (idx === index) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
    updateProgressBar();
  }

  // Initialize
  showStep(currentStepIndex);

  // Setup click listeners for each question step
  steps.forEach((step, stepIdx) => {
    if (step.classList.contains('quiz-results-card')) return;

    const options = step.querySelectorAll('.quiz-option');
    const feedback = step.querySelector('.quiz-feedback');
    const nextBtn = step.querySelector('.quiz-next-btn');
    let answered = false;

    options.forEach((option) => {
      option.addEventListener('click', () => {
        if (answered) return;
        answered = true;

        // Disable all options in this step
        options.forEach(opt => opt.disabled = true);

        const isCorrect = option.getAttribute('data-correct') === 'true';

        if (isCorrect) {
          option.classList.add('correct');
          feedback.classList.add('correct');
          feedback.textContent = feedback.getAttribute('data-correct-text') || 'Excellent! Correct answer.';
          score++;
        } else {
          option.classList.add('incorrect');
          feedback.classList.add('incorrect');
          feedback.textContent = feedback.getAttribute('data-incorrect-text') || 'Incorrect. Let\'s learn from this and keep going.';
          
          // Highlight correct answer
          options.forEach(opt => {
            if (opt.getAttribute('data-correct') === 'true') {
              opt.classList.add('correct');
            }
          });
        }

        // Show Next Button
        if (nextBtn) {
          nextBtn.style.display = 'inline-block';
        }
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentStepIndex++;
        
        // If next step is results screen
        if (currentStepIndex < steps.length) {
          if (steps[currentStepIndex].classList.contains('quiz-results-card')) {
            // Render results
            if (scoreDisplay) scoreDisplay.textContent = score;
            if (feedbackHeading) {
              const totalQuestions = Array.from(steps).filter(s => !s.classList.contains('quiz-results-card')).length;
              const ratio = score / totalQuestions;
              if (ratio === 1) {
                feedbackHeading.textContent = "🏆 Perfect Score! You're a Natural!";
              } else if (ratio >= 0.6) {
                feedbackHeading.textContent = "👍 Good Job! Keep Practicing!";
              } else {
                feedbackHeading.textContent = "💪 Don't Give Up! Try Again to Master!";
              }
            }
          }
          showStep(currentStepIndex);
        }
      });
    }
  });

  // Handle Retry button
  const retryBtn = document.querySelector('.quiz-retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      currentStepIndex = 0;
      score = 0;
      
      // Reset quiz steps
      steps.forEach((step) => {
        const options = step.querySelectorAll('.quiz-option');
        const feedback = step.querySelector('.quiz-feedback');
        const nextBtn = step.querySelector('.quiz-next-btn');

        options.forEach((opt) => {
          opt.disabled = false;
          opt.classList.remove('correct', 'incorrect');
        });

        if (feedback) {
          feedback.className = 'quiz-feedback';
          feedback.textContent = '';
        }

        if (nextBtn) {
          nextBtn.style.display = 'none';
        }
      });

      // Reset step handlers status
      steps.forEach((step) => {
        step.querySelectorAll('.quiz-option').forEach(opt => {
          // Re-clone to purge closure state easily or let event listener check state
        });
      });

      // Actually, we can just reload the page for a clean reset, but let's do a smooth state reset.
      // Re-enable click listener behavior by reloading the window or resetting the answered flags.
      // To ensure no closure answered state issues, a quick location.reload() is extremely robust,
      // but let's do state reset in DOM without reload to maintain premium SPA feel.
      // To do this reliably, we can re-initialize the script variables by running setup again.
      location.reload();
    });
  }
});
