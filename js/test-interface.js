/**
 * Doctors AI - Test Interface Page
 * Handles questions, answers, timer, progress, and different test types
 */

(function () {
  'use strict';

  const TEST_NAMES = {
    full: 'Full IELTS Test',
    quick: 'Quick 2-Click Test',
    truefalse: 'True / False',
    multiple: 'Multiple Choice',
    matching: 'Matching',
    fillblanks: 'Fill in the Blanks',
    listening: 'Listening Test',
    speaking: 'Speaking Test'
  };

  // Sample questions for demo
  const SAMPLE_QUESTIONS = [
    {
      text: 'The passage below discusses the impact of climate change on coastal ecosystems. According to the text, which of the following statements best describes the primary concern raised by marine biologists?',
      type: 'multiple',
      options: [
        'Rising sea levels are causing immediate extinction of species.',
        'Ocean acidification is disrupting the food chain.',
        'Temperature changes are affecting migration patterns.',
        'Pollution is the main threat to coastal biodiversity.'
      ]
    },
    {
      text: 'The author states that renewable energy will become the dominant power source by 2030. Is this statement supported by the passage?',
      type: 'truefalse'
    },
    {
      text: 'Complete the sentence: The study found that students who practiced _____ showed significant improvement in retention.',
      type: 'fillblanks',
      placeholder: 'Enter the missing word'
    },
    {
      text: 'Listen to the audio and select the correct answer about the main topic discussed.',
      type: 'listening',
      options: ['Technology in education', 'Climate policy', 'Healthcare reform', 'Urban planning']
    },
    {
      text: 'Describe your daily routine and how you manage your time. Speak for at least 1 minute.',
      type: 'speaking'
    }
  ];

  // State
  let currentQuestion = 1;
  let totalQuestions = 5;
  let answers = {};
  let timerInterval = null;
  let timeRemaining = 15 * 60; // 15 minutes in seconds

  // Get test type from URL
  const urlParams = new URLSearchParams(window.location.search);
  const testType = urlParams.get('test') || 'full';

  // DOM elements
  const testTypeBadge = document.getElementById('testTypeBadge');
  const progressFill = document.getElementById('progressFill');
  const timerDisplay = document.getElementById('timerDisplay');
  const timerEl = document.getElementById('timer');
  const exitBtn = document.getElementById('exitBtn');
  const questionNav = document.getElementById('questionNav');
  const questionCard = document.getElementById('questionCard');
  const questionText = document.getElementById('questionText');
  const questionMedia = document.getElementById('questionMedia');
  const answerArea = document.getElementById('answerArea');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const submitModal = document.getElementById('submitModal');
  const modalCancel = document.getElementById('modalCancel');
  const modalConfirm = document.getElementById('modalConfirm');

  // Update test type badge
  function setTestType() {
    testTypeBadge.textContent = TEST_NAMES[testType] || TEST_NAMES.full;
  }

  // Timer
  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      timeRemaining--;
      timerDisplay.textContent = formatTime(timeRemaining);
      if (timeRemaining <= 60) timerEl.classList.add('warning');
      if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        submitTest();
      }
    }, 1000);
  }

  // Progress
  function updateProgress() {
    const answered = Object.keys(answers).length;
    const percent = Math.round((answered / totalQuestions) * 100);
    progressFill.style.width = `${percent}%`;
  }

  // Render answer area based on question type
  function renderAnswerArea(question) {
    const type = question.type || 'multiple';

    if (type === 'multiple' || type === 'listening') {
      const options = question.options || ['Option A', 'Option B', 'Option C', 'Option D'];
      const letters = ['A', 'B', 'C', 'D'];
      let html = type === 'listening' ? `
        <div class="audio-player">
          <div class="audio-controls">
            <button class="play-btn" id="playAudio">▶</button>
            <span>Listen to the audio and select your answer</span>
          </div>
          <div class="options-container">
      ` : '<div class="options-container">';

      options.forEach((opt, i) => {
        html += `
          <button class="option-btn" data-option="${letters[i].toLowerCase()}">
            <span class="option-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `;
      });
      html += '</div>';
      if (type === 'listening') html += '</div>';
      answerArea.innerHTML = html;
    } else if (type === 'truefalse') {
      answerArea.innerHTML = `
        <div class="tf-buttons">
          <button class="tf-btn true-btn">True</button>
          <button class="tf-btn false-btn">False</button>
        </div>
      `;
    } else if (type === 'fillblanks') {
      answerArea.innerHTML = `
        <div class="blank-fields">
          <div class="blank-field">
            <input type="text" class="blank-input" placeholder="${question.placeholder || 'Enter your answer'}">
          </div>
        </div>
      `;
    } else if (type === 'speaking') {
      answerArea.innerHTML = `
        <div class="speaking-area">
          <button class="mic-btn" id="micBtn">🎤</button>
          <div class="waveform" id="waveform">
            ${Array(8).fill('<span class="waveform-bar"></span>').join('')}
          </div>
        </div>
      `;
    } else if (type === 'matching') {
      answerArea.innerHTML = `
        <div class="matching-area">
          <div class="match-pair">
            <span class="match-item">Item 1</span>
            <span>→</span>
            <span class="match-item match-drop">Drop here</span>
          </div>
          <div class="match-pair">
            <span class="match-item">Item 2</span>
            <span>→</span>
            <span class="match-item match-drop">Drop here</span>
          </div>
        </div>
      `;
    }

    attachAnswerListeners();
  }

  // Attach event listeners to answer elements
  function attachAnswerListeners() {
    // Option buttons
    answerArea.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        answerArea.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        answers[currentQuestion] = btn.dataset.option;
        updateProgress();
        updateQuestionNav();
      });
    });

    // True/False
    answerArea.querySelectorAll('.tf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        answerArea.querySelectorAll('.tf-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        answers[currentQuestion] = btn.classList.contains('true-btn') ? 'true' : 'false';
        updateProgress();
        updateQuestionNav();
      });
    });

    // Fill blanks
    const blankInput = answerArea.querySelector('.blank-input');
    if (blankInput) {
      blankInput.addEventListener('input', () => {
        answers[currentQuestion] = blankInput.value;
        updateProgress();
      });
      blankInput.value = answers[currentQuestion] || '';
    }

    // Mic button (speaking)
    const micBtn = answerArea.querySelector('#micBtn');
    if (micBtn) {
      micBtn.addEventListener('click', () => {
        micBtn.classList.toggle('recording');
        const waveform = answerArea.querySelector('#waveform');
        if (waveform) waveform.style.display = micBtn.classList.contains('recording') ? 'flex' : 'none';
      });
    }

    // Play audio (listening)
    const playBtn = answerArea.querySelector('#playAudio');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        playBtn.textContent = playBtn.textContent === '▶' ? '⏸' : '▶';
      });
    }
  }

  // Load question
  function loadQuestion(num) {
    currentQuestion = num;
    const question = SAMPLE_QUESTIONS[num - 1] || SAMPLE_QUESTIONS[0];

    questionCard.classList.remove('question-fade');
    void questionCard.offsetWidth;
    questionCard.classList.add('question-fade');

    questionText.textContent = question.text;

    // Show/hide media placeholder
    if (question.type === 'listening' || question.type === 'speaking') {
      questionMedia.style.display = 'block';
      questionMedia.innerHTML = question.type === 'listening' ? '🔊 Audio player' : '🎤 Recording area';
    } else {
      questionMedia.style.display = 'none';
    }

    renderAnswerArea(question);

    // Restore saved answer
    if (answers[currentQuestion]) {
      const type = question.type;
      if (type === 'multiple' || type === 'listening') {
        const opt = answerArea.querySelector(`[data-option="${answers[currentQuestion]}"]`);
        if (opt) opt.classList.add('selected');
      } else if (type === 'truefalse') {
        const btn = answerArea.querySelector(answers[currentQuestion] === 'true' ? '.true-btn' : '.false-btn');
        if (btn) btn.classList.add('selected');
      } else if (type === 'fillblanks') {
        const input = answerArea.querySelector('.blank-input');
        if (input) input.value = answers[currentQuestion];
      }
    }

    updateQuestionNav();
  }

  // Update question nav buttons
  function updateQuestionNav() {
    questionNav.querySelectorAll('.q-nav-btn').forEach((btn) => {
      const q = parseInt(btn.dataset.q, 10);
      btn.classList.remove('current', 'answered');
      if (q === currentQuestion) btn.classList.add('current');
      if (answers[q]) btn.classList.add('answered');
    });
  }

  // Navigation
  function goPrev() {
    if (currentQuestion > 1) {
      loadQuestion(currentQuestion - 1);
    }
  }

  function goNext() {
    if (currentQuestion < totalQuestions) {
      loadQuestion(currentQuestion + 1);
    }
  }

  // Submit
  function showSubmitModal() {
    const answered = Object.keys(answers).length;
    submitModal.querySelector('.modal-text').textContent =
      `You have answered ${answered} of ${totalQuestions} questions. Are you sure you want to submit? You cannot change your answers after submitting.`;
    submitModal.classList.add('active');
  }

  function hideSubmitModal() {
    submitModal.classList.remove('active');
  }

  function submitTest() {
    hideSubmitModal();
    clearInterval(timerInterval);
    alert('Test submitted! (Demo - would show results)');
    window.location.href = 'index.html';
  }

  // Exit
  function handleExit() {
    if (Object.keys(answers).length > 0) {
      if (confirm('Your progress will be lost. Are you sure you want to exit?')) {
        window.location.href = 'index.html';
      }
    } else {
      window.location.href = 'index.html';
    }
  }

  // Init
  function init() {
    setTestType();
    startTimer();
    updateProgress();

    // Build question nav
    questionNav.innerHTML = '';
    for (let i = 1; i <= totalQuestions; i++) {
      const btn = document.createElement('button');
      btn.className = 'q-nav-btn' + (i === 1 ? ' current' : '');
      btn.dataset.q = i;
      btn.setAttribute('aria-label', `Question ${i}`);
      btn.textContent = i;
      btn.addEventListener('click', () => loadQuestion(i));
      questionNav.appendChild(btn);
    }

    loadQuestion(1);

    prevBtn.addEventListener('click', goPrev);
    nextBtn.addEventListener('click', goNext);
    submitBtn.addEventListener('click', showSubmitModal);
    modalCancel.addEventListener('click', hideSubmitModal);
    modalConfirm.addEventListener('click', submitTest);
    exitBtn.addEventListener('click', handleExit);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
