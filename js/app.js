const App = {
    // ==========================================
    // APPLICATION STATE
    // ==========================================
    
    // Current quiz instance
    quiz: null,
    
    // ScoreBoard instance
    scoreBoard: null,
    
    // Selected options
    selectedCategory: null,
    selectedDifficulty: 'easy',
    playerName: '',
    
    // DOM Elements cache
    elements: {},
    
    // Answer delay before moving to next question
    ANSWER_DELAY: 1500,
    FEEDBACK_DELAY: 1000,

    // ==========================================
    // INITIALIZATION
    // ==========================================

    /**
     * Initialize the application
     */
    init: function() {
        console.log('🧠 QuizMaster initializing...');
        
        // Initialize ScoreBoard
        this.scoreBoard = new ScoreBoard();
        
        // Cache DOM elements
        this.cacheElements();
        
        // Render categories
        this.renderCategories();
        
        // Bind event listeners
        this.bindEvents();
        
        // Show home screen
        this.showScreen('home-screen');
        
        console.log('✅ QuizMaster ready!');
    },

    /**
     * Cache frequently used DOM elements
     */
    cacheElements: function() {
        this.elements = {
            // Screens
            homeScreen: document.getElementById('home-screen'),
            quizScreen: document.getElementById('quiz-screen'),
            resultScreen: document.getElementById('result-screen'),
            leaderboardScreen: document.getElementById('leaderboard-screen'),
            
            // Home screen elements
            categoryGrid: document.getElementById('category-grid'),
            playerNameInput: document.getElementById('player-name'),
            startBtn: document.getElementById('start-btn'),
            viewLeaderboardBtn: document.getElementById('view-leaderboard-btn'),
            difficultyBtns: document.querySelectorAll('.difficulty-btn'),
            
            // Quiz screen elements
            currentCategory: document.getElementById('current-category'),
            currentDifficulty: document.getElementById('current-difficulty'),
            quitBtn: document.getElementById('quit-btn'),
            progressFill: document.getElementById('progress-fill'),
            currentQuestionNum: document.getElementById('current-question-num'),
            totalQuestions: document.getElementById('total-questions'),
            questionNumber: document.getElementById('question-number'),
            questionText: document.getElementById('question-text'),
            answersContainer: document.getElementById('answers-container'),
            currentScore: document.getElementById('current-score'),
            currentStreak: document.getElementById('current-streak'),
            
            // Result screen elements
            resultIcon: document.getElementById('result-icon'),
            resultTitle: document.getElementById('result-title'),
            resultSubtitle: document.getElementById('result-subtitle'),
            finalScore: document.getElementById('final-score'),
            correctAnswersEl: document.getElementById('correct-answers'),
            wrongAnswersEl: document.getElementById('wrong-answers'),
            accuracyPercent: document.getElementById('accuracy-percent'),
            timeTaken: document.getElementById('time-taken'),
            bestStreakEl: document.getElementById('best-streak'),
            highScoreBadge: document.getElementById('high-score-badge'),
            playAgainBtn: document.getElementById('play-again-btn'),
            changeCategoryBtn: document.getElementById('change-category-btn'),
            resultLeaderboardBtn: document.getElementById('result-leaderboard-btn'),
            
            // Leaderboard screen elements
            categoryFilters: document.getElementById('category-filters'),
            leaderboardBody: document.getElementById('leaderboard-body'),
            leaderboardEmpty: document.getElementById('leaderboard-empty'),
            clearLeaderboardBtn: document.getElementById('clear-leaderboard-btn'),
            backHomeBtn: document.getElementById('back-home-btn'),
            
            // Modals and overlays
            feedbackOverlay: document.getElementById('feedback-overlay'),
            feedbackIcon: document.getElementById('feedback-icon'),
            feedbackText: document.getElementById('feedback-text'),
            feedbackPoints: document.getElementById('feedback-points'),
            feedbackContent: document.getElementById('feedback-content'),
            quitModal: document.getElementById('quit-modal'),
            cancelQuitBtn: document.getElementById('cancel-quit-btn'),
            confirmQuitBtn: document.getElementById('confirm-quit-btn'),
            
            // Toast
            toast: document.getElementById('toast'),
            toastMessage: document.getElementById('toast-message')
        };
    },

    // ==========================================
    // EVENT BINDING
    // ==========================================

    /**
     * Bind all event listeners
     */
    bindEvents: function() {
        // Category selection (event delegation)
        this.elements.categoryGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.category-card');
            if (card) {
                this.selectCategory(card.dataset.category, card.dataset.name);
            }
        });
        
        // Difficulty selection
        this.elements.difficultyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.selectDifficulty(btn.dataset.difficulty);
            });
        });
        
        // Player name input
        this.elements.playerNameInput.addEventListener('input', () => {
            this.updateStartButton();
        });
        
        // Start button
        this.elements.startBtn.addEventListener('click', () => {
            this.startQuiz();
        });
        
        // View leaderboard
        this.elements.viewLeaderboardBtn.addEventListener('click', () => {
            this.showLeaderboard();
        });
        
        // Quit button
        this.elements.quitBtn.addEventListener('click', () => {
            this.showQuitModal();
        });
        
        // Quit modal buttons
        this.elements.cancelQuitBtn.addEventListener('click', () => {
            this.hideQuitModal();
        });
        
        this.elements.confirmQuitBtn.addEventListener('click', () => {
            this.quitQuiz();
        });
        
        // Answer selection (event delegation)
        this.elements.answersContainer.addEventListener('click', (e) => {
            const answerBtn = e.target.closest('.answer-btn');
            if (answerBtn && !answerBtn.disabled) {
                this.handleAnswerClick(parseInt(answerBtn.dataset.index));
            }
        });
        
        // Result screen buttons
        this.elements.playAgainBtn.addEventListener('click', () => {
            this.playAgain();
        });
        
        this.elements.changeCategoryBtn.addEventListener('click', () => {
            this.goToHome();
        });
        
        this.elements.resultLeaderboardBtn.addEventListener('click', () => {
            this.showLeaderboard();
        });
        
        // Leaderboard screen buttons
        this.elements.backHomeBtn.addEventListener('click', () => {
            this.goToHome();
        });
        
        this.elements.clearLeaderboardBtn.addEventListener('click', () => {
            this.clearLeaderboard();
        });
        
        // Leaderboard filter (event delegation)
        document.querySelector('.leaderboard-filter').addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                this.filterLeaderboard(e.target.dataset.filter);
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });
    },

    // ==========================================
    // SCREEN MANAGEMENT
    // ==========================================

    /**
     * Shows a specific screen
     * @param {string} screenId - ID of screen to show
     */
    showScreen: function(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show requested screen
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
        }
    },

    /**
     * Goes to home screen
     */
    goToHome: function() {
        this.showScreen('home-screen');
        this.resetHomeState();
    },

    /**
     * Resets home screen state
     */
    resetHomeState: function() {
        // Keep selected category and difficulty for convenience
        this.updateStartButton();
    },

    // ==========================================
    // CATEGORY & DIFFICULTY SELECTION
    // ==========================================

    /**
     * Renders category cards
     */
    renderCategories: function() {
        const categories = QuestionBank.getCategories();
        const container = this.elements.categoryGrid;
        
        container.innerHTML = categories.map(cat => `
            <div class="category-card" data-category="${cat.id}" data-name="${cat.name}">
                <span class="category-icon">${cat.icon}</span>
                <span class="category-name">${cat.name}</span>
                <span class="category-count">${cat.questionCount} questions</span>
            </div>
        `).join('');
        
        // Also render category filters for leaderboard
        this.renderCategoryFilters(categories);
    },

    /**
     * Renders category filter buttons for leaderboard
     * @param {Array} categories - Array of category objects
     */
    renderCategoryFilters: function(categories) {
        const container = this.elements.categoryFilters;
        
        container.innerHTML = categories.map(cat => `
            <button class="filter-btn" data-filter="${cat.id}">${cat.icon} ${cat.name}</button>
        `).join('');
    },

    /**
     * Selects a category
     * @param {string} categoryId - Category ID
     * @param {string} categoryName - Category display name
     */
    selectCategory: function(categoryId, categoryName) {
        this.selectedCategory = categoryId;
        
        // Update UI
        document.querySelectorAll('.category-card').forEach(card => {
            card.classList.remove('selected');
            if (card.dataset.category === categoryId) {
                card.classList.add('selected');
            }
        });
        
        this.updateStartButton();
    },

    /**
     * Selects a difficulty level
     * @param {string} difficulty - Difficulty level
     */
    selectDifficulty: function(difficulty) {
        this.selectedDifficulty = difficulty;
        
        // Update UI
        this.elements.difficultyBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.difficulty === difficulty) {
                btn.classList.add('active');
            }
        });
    },

    /**
     * Updates start button state
     */
    updateStartButton: function() {
        const hasCategory = this.selectedCategory !== null;
        const hasName = this.elements.playerNameInput.value.trim().length > 0;
        
        this.elements.startBtn.disabled = !(hasCategory && hasName);
    },

    // ==========================================
    // QUIZ MANAGEMENT
    // ==========================================

    /**
     * Starts a new quiz
     */
    startQuiz: function() {
        // Get selected options
        const category = this.selectedCategory;
        const categoryName = document.querySelector(`.category-card[data-category="${category}"]`)?.dataset.name || category;
        const difficulty = this.selectedDifficulty;
        const playerName = this.elements.playerNameInput.value.trim() || 'Player';
        
        this.playerName = playerName;
        
        // Create new Quiz instance
        this.quiz = new Quiz({
            category: category,
            categoryName: categoryName,
            difficulty: difficulty,
            playerName: playerName,
            questionsCount: 10,
            onQuestionChange: (data) => this.handleQuestionChange(data),
            onScoreUpdate: (data) => this.handleScoreUpdate(data),
            onQuizComplete: (results) => this.handleQuizComplete(results),
            onAnswerResult: (result) => this.handleAnswerResult(result),
            onTimeUp: (data) => this.handleTimeUp(data)
        });
        
        // Initialize and start
        this.quiz.initialize();
        
        // Update UI
        this.elements.currentCategory.textContent = categoryName;
        this.elements.currentDifficulty.textContent = this.capitalize(difficulty);
        this.elements.currentDifficulty.className = `difficulty-badge ${difficulty}`;
        this.elements.totalQuestions.textContent = this.quiz.questions.length;
        this.elements.currentScore.textContent = '0';
        this.elements.currentStreak.textContent = '0 🔥';
        
        // Show quiz screen
        this.showScreen('quiz-screen');
        
        // Start the quiz
        this.quiz.start();
    },

    /**
     * Handles question change
     * @param {Object} data - Question data
     */
    handleQuestionChange: function(data) {
        const question = data.question;
        const questionNum = data.questionNumber;
        const total = data.totalQuestions;
        
        // Update progress
        const progress = ((questionNum - 1) / total) * 100;
        this.elements.progressFill.style.width = `${progress}%`;
        this.elements.currentQuestionNum.textContent = questionNum;
        
        // Update question display
        this.elements.questionNumber.textContent = `Question ${questionNum}`;
        this.elements.questionText.textContent = question.text;
        
        // Render answer options
        this.renderAnswers(question.options);
        
        // Enable answer buttons
        this.enableAnswerButtons();
    },

    /**
     * Renders answer buttons
     * @param {Array} options - Array of answer options
     */
    renderAnswers: function(options) {
        const letters = ['A', 'B', 'C', 'D'];
        
        this.elements.answersContainer.innerHTML = options.map((option, index) => `
            <button class="answer-btn" data-index="${index}">
                <span class="answer-letter">${letters[index]}</span>
                <span class="answer-text">${option}</span>
                <span class="answer-icon"></span>
            </button>
        `).join('');
    },

    /**
     * Handles answer button click
     * @param {number} answerIndex - Index of selected answer
     */
    handleAnswerClick: function(answerIndex) {
        // Disable all answer buttons
        this.disableAnswerButtons();
        
        // Submit answer to quiz
        this.quiz.submitAnswer(answerIndex);
    },

    /**
     * Handles answer result
     * @param {Object} result - Result data
     */
    handleAnswerResult: function(result) {
        const buttons = this.elements.answersContainer.querySelectorAll('.answer-btn');
        
        // Highlight correct and incorrect answers
        buttons.forEach((btn, index) => {
            if (index === result.correctAnswerIndex) {
                btn.classList.add('correct');
                btn.querySelector('.answer-icon').textContent = '✓';
            } else if (btn.dataset.index == this.quiz.getCurrentQuestion().userAnswer && !result.isCorrect) {
                btn.classList.add('incorrect');
                btn.querySelector('.answer-icon').textContent = '✗';
            }
        });
        
        // Show feedback overlay
        this.showFeedback(result);
        
        // Move to next question after delay
        setTimeout(() => {
            this.hideFeedback();
            
            setTimeout(() => {
                this.quiz.nextQuestion();
            }, 300);
        }, this.FEEDBACK_DELAY);
    },

    /**
     * Handles time up
     * @param {Object} data - Time up data
     */
    handleTimeUp: function(data) {
        // Disable answer buttons
        this.disableAnswerButtons();
        
        // Highlight correct answer
        const buttons = this.elements.answersContainer.querySelectorAll('.answer-btn');
        buttons.forEach((btn, index) => {
            if (index === data.correctAnswerIndex) {
                btn.classList.add('correct');
                btn.querySelector('.answer-icon').textContent = '✓';
            }
        });
        
        // Show time up feedback
        this.showFeedback({
            isCorrect: false,
            isTimeout: true,
            pointsEarned: 0
        });
        
        // Move to next question after delay
        setTimeout(() => {
            this.hideFeedback();
            
            setTimeout(() => {
                this.quiz.nextQuestion();
            }, 300);
        }, this.FEEDBACK_DELAY);
    },

    /**
     * Handles score update
     * @param {Object} data - Score data
     */
    handleScoreUpdate: function(data) {
        this.elements.currentScore.textContent = data.score;
        this.elements.currentStreak.textContent = `${data.streak} 🔥`;
    },

    /**
     * Handles quiz completion
     * @param {Object} results - Quiz results
     */
    handleQuizComplete: function(results) {
        // Save score to leaderboard
        const scoreResult = this.scoreBoard.addScore(results);
        
        // Get grade
        const grade = Quiz.getGrade(results.accuracy);
        
        // Update result screen
        this.elements.resultIcon.textContent = grade.icon;
        this.elements.resultTitle.textContent = grade.title;
        this.elements.resultSubtitle.textContent = grade.subtitle;
        this.elements.finalScore.textContent = results.score;
        this.elements.correctAnswersEl.textContent = results.correctAnswers;
        this.elements.wrongAnswersEl.textContent = results.wrongAnswers;
        this.elements.accuracyPercent.textContent = `${results.accuracy}%`;
        this.elements.timeTaken.textContent = this.formatTime(results.timeTaken);
        this.elements.bestStreakEl.textContent = results.bestStreak;
        
        // Show high score badge if applicable
        if (scoreResult.isHighScore) {
            this.elements.highScoreBadge.classList.remove('hidden');
        } else {
            this.elements.highScoreBadge.classList.add('hidden');
        }
        
        // Show result screen
        this.showScreen('result-screen');
    },

    /**
     * Shows feedback overlay
     * @param {Object} result - Answer result
     */
    showFeedback: function(result) {
        const overlay = this.elements.feedbackOverlay;
        const icon = this.elements.feedbackIcon;
        const text = this.elements.feedbackText;
        const points = this.elements.feedbackPoints;
        
        if (result.isTimeout) {
            icon.textContent = '⏱️';
            icon.className = 'feedback-icon timeout';
            text.textContent = 'Time\'s Up!';
            points.textContent = 'No points';
            points.className = 'feedback-points negative';
        } else if (result.isCorrect) {
            icon.textContent = '✓';
            icon.className = 'feedback-icon correct';
            text.textContent = 'Correct!';
            points.textContent = `+${result.pointsEarned} points`;
            points.className = 'feedback-points positive';
        } else {
            icon.textContent = '✗';
            icon.className = 'feedback-icon incorrect';
            text.textContent = 'Wrong!';
            points.textContent = 'No points';
            points.className = 'feedback-points negative';
        }
        
        overlay.classList.remove('hidden');
        setTimeout(() => overlay.classList.add('show'), 10);
    },

    /**
     * Hides feedback overlay
     */
    hideFeedback: function() {
        const overlay = this.elements.feedbackOverlay;
        overlay.classList.remove('show');
        setTimeout(() => overlay.classList.add('hidden'), 300);
    },

    /**
     * Enables answer buttons
     */
    enableAnswerButtons: function() {
        const buttons = this.elements.answersContainer.querySelectorAll('.answer-btn');
        buttons.forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('correct', 'incorrect');
        });
    },

    /**
     * Disables answer buttons
     */
    disableAnswerButtons: function() {
        const buttons = this.elements.answersContainer.querySelectorAll('.answer-btn');
        buttons.forEach(btn => {
            btn.disabled = true;
        });
    },

    /**
     * Shows quit confirmation modal
     */
    showQuitModal: function() {
        this.quiz.pause();
        this.elements.quitModal.classList.remove('hidden');
        setTimeout(() => this.elements.quitModal.classList.add('show'), 10);
    },

    /**
     * Hides quit confirmation modal
     */
    hideQuitModal: function() {
        this.elements.quitModal.classList.remove('show');
        setTimeout(() => {
            this.elements.quitModal.classList.add('hidden');
            this.quiz.resume();
        }, 300);
    },

    /**
     * Quits the current quiz
     */
    quitQuiz: function() {
        this.quiz.quit();
        this.hideQuitModal();
        this.goToHome();
        this.showToast('Quiz ended');
    },

    /**
     * Plays the same category again
     */
    playAgain: function() {
        this.startQuiz();
    },

    // ==========================================
    // LEADERBOARD
    // ==========================================

    /**
     * Shows leaderboard screen
     * @param {string} filter - Optional category filter
     */
    showLeaderboard: function(filter = 'all') {
        this.showScreen('leaderboard-screen');
        this.renderLeaderboard(filter);
        this.updateFilterButtons(filter);
    },

    /**
     * Renders leaderboard table
     * @param {string} filter - Category filter
     */
    renderLeaderboard: function(filter = 'all') {
        const scores = this.scoreBoard.getScoresByCategory(filter);
        const tbody = this.elements.leaderboardBody;
        const empty = this.elements.leaderboardEmpty;
        
        if (scores.length === 0) {
            tbody.innerHTML = '';
            empty.classList.remove('hidden');
            return;
        }
        
        empty.classList.add('hidden');
        
        tbody.innerHTML = scores.slice(0, 20).map((score, index) => {
            const rank = index + 1;
            let rankClass = '';
            let rankDisplay = rank;
            
            if (rank === 1) {
                rankClass = 'rank-1';
                rankDisplay = '🥇';
            } else if (rank === 2) {
                rankClass = 'rank-2';
                rankDisplay = '🥈';
            } else if (rank === 3) {
                rankClass = 'rank-3';
                rankDisplay = '🥉';
            }
            
            return `
                <tr>
                    <td class="rank-cell ${rankClass}">${rankDisplay}</td>
                    <td class="player-cell">${this.escapeHtml(score.playerName)}</td>
                    <td>${score.categoryName || score.category}</td>
                    <td>${score.score}</td>
                    <td>${score.accuracy}%</td>
                </tr>
            `;
        }).join('');
    },

    /**
     * Filters leaderboard by category
     * @param {string} filter - Category filter
     */
    filterLeaderboard: function(filter) {
        this.renderLeaderboard(filter);
        this.updateFilterButtons(filter);
    },

    /**
     * Updates filter button states
     * @param {string} activeFilter - Currently active filter
     */
    updateFilterButtons: function(activeFilter) {
        document.querySelectorAll('.leaderboard-filter .filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === activeFilter) {
                btn.classList.add('active');
            }
        });
    },

    /**
     * Clears the leaderboard
     */
    clearLeaderboard: function() {
        if (confirm('Are you sure you want to clear all scores? This cannot be undone.')) {
            this.scoreBoard.clearAllScores();
            this.renderLeaderboard('all');
            this.showToast('Leaderboard cleared');
        }
    },

    // ==========================================
    // KEYBOARD NAVIGATION
    // ==========================================

    /**
     * Handles keyboard input
     * @param {KeyboardEvent} e - Keyboard event
     */
    handleKeyPress: function(e) {
        // Only handle during quiz
        if (!this.quiz || !this.quiz.isActive) return;
        
        const key = e.key.toLowerCase();
        
        // Answer selection with number keys or A, B, C, D
        if (['1', '2', '3', '4', 'a', 'b', 'c', 'd'].includes(key)) {
            const index = ['1', 'a'].includes(key) ? 0 :
                          ['2', 'b'].includes(key) ? 1 :
                          ['3', 'c'].includes(key) ? 2 : 3;
            
            const answerBtn = this.elements.answersContainer.querySelector(`[data-index="${index}"]`);
            if (answerBtn && !answerBtn.disabled) {
                this.handleAnswerClick(index);
            }
        }
        
        // Escape to show quit modal
        if (e.key === 'Escape') {
            if (this.elements.quitModal.classList.contains('show')) {
                this.hideQuitModal();
            } else {
                this.showQuitModal();
            }
        }
    },

    // ==========================================
    // UTILITY FUNCTIONS
    // ==========================================

    /**
     * Shows toast notification
     * @param {string} message - Message to display
     */
    showToast: function(message) {
        this.elements.toastMessage.textContent = message;
        this.elements.toast.classList.remove('hidden');
        setTimeout(() => this.elements.toast.classList.add('show'), 10);
        
        setTimeout(() => {
            this.elements.toast.classList.remove('show');
            setTimeout(() => this.elements.toast.classList.add('hidden'), 300);
        }, 3000);
    },

    /**
     * Formats time for display
     * @param {number} seconds - Time in seconds
     * @returns {string} Formatted time string
     */
    formatTime: function(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    },

    /**
     * Capitalizes first letter
     * @param {string} str - String to capitalize
     * @returns {string} Capitalized string
     */
    capitalize: function(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    /**
     * Escapes HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml: function(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// ==========================================
// INITIALIZE APPLICATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});