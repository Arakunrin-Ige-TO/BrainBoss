class Quiz {
    /**
     * Creates a new Quiz instance
     * @param {Object} config - Quiz configuration
     */
    constructor(config = {}) {
        // Configuration
        this.category = config.category || 'javascript';
        this.categoryName = config.categoryName || 'JavaScript';
        this.difficulty = config.difficulty || 'easy';
        this.playerName = config.playerName || 'Player';
        this.questionsCount = config.questionsCount || 10;
        
        // Timer durations based on difficulty
        this.timerDurations = {
            easy: 30,
            medium: 20,
            hard: 10
        };
        
        // Points configuration
        this.pointsConfig = {
            base: 100,
            timeBonus: 10,      // Points per second remaining
            streakBonus: 50,    // Bonus per streak level
            difficultyMultiplier: {
                easy: 1,
                medium: 1.5,
                hard: 2
            }
        };
        
        // Quiz state
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.currentStreak = 0;
        this.bestStreak = 0;
        this.totalTimeSpent = 0;
        this.isActive = false;
        this.isComplete = false;
        
        // Timer instance
        this.timer = null;
        
        // Callbacks
        this.onQuestionChange = config.onQuestionChange || function() {};
        this.onScoreUpdate = config.onScoreUpdate || function() {};
        this.onQuizComplete = config.onQuizComplete || function() {};
        this.onAnswerResult = config.onAnswerResult || function() {};
        this.onTimeUp = config.onTimeUp || function() {};
    }

    /**
     * Initializes the quiz with questions
     */
    initialize() {
        // Get random questions for the selected category
        const questionData = QuestionBank.getRandomQuestions(
            this.category, 
            this.questionsCount
        );
        
        // Create Question instances
        this.questions = questionData.map((q, index) => new Question(q, index));
        
        // Reset state
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.currentStreak = 0;
        this.bestStreak = 0;
        this.totalTimeSpent = 0;
        this.isActive = true;
        this.isComplete = false;
        
        // Initialize timer
        this.initializeTimer();
        
        console.log(`Quiz initialized: ${this.questions.length} questions`);
    }

    /**
     * Initializes the timer with callbacks
     */
    initializeTimer() {
        const duration = this.timerDurations[this.difficulty];
        
        this.timer = new Timer(duration, {
            onTick: (remaining) => {
                // Optional: track time per question
            },
            onComplete: () => {
                this.handleTimeUp();
            },
            onWarning: () => {
                // Timer is at 5 seconds
            }
        });
    }

    /**
     * Starts the quiz
     */
    start() {
        if (this.questions.length === 0) {
            console.error('Quiz not initialized. Call initialize() first.');
            return;
        }
        
        this.isActive = true;
        this.showCurrentQuestion();
        this.timer.start();
    }

    /**
     * Shows the current question
     */
    showCurrentQuestion() {
        const question = this.getCurrentQuestion();
        
        if (question) {
            this.onQuestionChange({
                question: question,
                questionNumber: this.currentQuestionIndex + 1,
                totalQuestions: this.questions.length,
                score: this.score,
                streak: this.currentStreak
            });
        }
    }

    /**
     * Gets the current question
     * @returns {Question|null} Current question or null
     */
    getCurrentQuestion() {
        if (this.currentQuestionIndex < this.questions.length) {
            return this.questions[this.currentQuestionIndex];
        }
        return null;
    }

    /**
     * Handles answer submission
     * @param {number} answerIndex - Index of selected answer
     */
    submitAnswer(answerIndex) {
        if (!this.isActive || this.isComplete) return;
        
        // Stop timer and get remaining time
        const timeRemaining = this.timer.getRemaining();
        const timeSpent = this.timer.getElapsed();
        this.timer.stop();
        
        // Get current question
        const question = this.getCurrentQuestion();
        if (!question) return;
        
        // Check answer
        const isCorrect = question.checkAnswer(answerIndex);
        question.setTimeSpent(timeSpent);
        this.totalTimeSpent += timeSpent;
        
        // Calculate points
        let pointsEarned = 0;
        
        if (isCorrect) {
            this.correctAnswers++;
            this.currentStreak++;
            
            // Update best streak
            if (this.currentStreak > this.bestStreak) {
                this.bestStreak = this.currentStreak;
            }
            
            // Calculate points
            pointsEarned = this.calculatePoints(timeRemaining, this.currentStreak);
            this.score += pointsEarned;
        } else {
            this.wrongAnswers++;
            this.currentStreak = 0;
        }
        
        // Trigger callbacks
        this.onAnswerResult({
            isCorrect,
            correctAnswerIndex: question.correctAnswerIndex,
            pointsEarned,
            explanation: question.explanation,
            streak: this.currentStreak
        });
        
        this.onScoreUpdate({
            score: this.score,
            streak: this.currentStreak,
            correctAnswers: this.correctAnswers
        });
    }

    /**
     * Calculates points for a correct answer
     * @param {number} timeRemaining - Seconds remaining on timer
     * @param {number} streak - Current streak count
     * @returns {number} Points earned
     */
    calculatePoints(timeRemaining, streak) {
        const config = this.pointsConfig;
        const multiplier = config.difficultyMultiplier[this.difficulty];
        
        // Base points
        let points = config.base;
        
        // Time bonus
        points += timeRemaining * config.timeBonus;
        
        // Streak bonus (increases with streak length)
        if (streak > 1) {
            points += (streak - 1) * config.streakBonus;
        }
        
        // Apply difficulty multiplier
        points = Math.round(points * multiplier);
        
        return points;
    }

    /**
     * Moves to the next question
     */
    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex >= this.questions.length) {
            this.endQuiz();
        } else {
            this.timer.reset();
            this.timer.start();
            this.showCurrentQuestion();
        }
    }

    /**
     * Handles time up scenario
     */
    handleTimeUp() {
        if (!this.isActive || this.isComplete) return;
        
        const question = this.getCurrentQuestion();
        if (question && !question.isAnswered) {
            // Mark as wrong
            question.isAnswered = true;
            question.isCorrect = false;
            question.timeSpent = this.timerDurations[this.difficulty];
            
            this.wrongAnswers++;
            this.currentStreak = 0;
            this.totalTimeSpent += this.timerDurations[this.difficulty];
            
            // Trigger time up callback
            this.onTimeUp({
                correctAnswerIndex: question.correctAnswerIndex,
                explanation: question.explanation
            });
            
            this.onScoreUpdate({
                score: this.score,
                streak: this.currentStreak,
                correctAnswers: this.correctAnswers
            });
        }
    }

    /**
     * Ends the quiz and calculates final results
     */
    endQuiz() {
        this.isActive = false;
        this.isComplete = true;
        this.timer.stop();
        
        const results = this.getResults();
        this.onQuizComplete(results);
    }

    /**
     * Gets quiz results
     * @returns {Object} Results object
     */
    getResults() {
        const accuracy = this.questions.length > 0 
            ? Math.round((this.correctAnswers / this.questions.length) * 100)
            : 0;
        
        return {
            playerName: this.playerName,
            category: this.category,
            categoryName: this.categoryName,
            difficulty: this.difficulty,
            score: this.score,
            correctAnswers: this.correctAnswers,
            wrongAnswers: this.wrongAnswers,
            totalQuestions: this.questions.length,
            accuracy: accuracy,
            bestStreak: this.bestStreak,
            timeTaken: this.totalTimeSpent,
            questionsDetail: this.questions.map(q => q.getSummary())
        };
    }

    /**
     * Gets result grade based on accuracy
     * @param {number} accuracy - Accuracy percentage
     * @returns {Object} Grade object with icon and message
     */
    static getGrade(accuracy) {
        if (accuracy >= 90) {
            return {
                icon: '🏆',
                title: 'Excellent!',
                subtitle: 'You\'re a quiz champion!'
            };
        } else if (accuracy >= 70) {
            return {
                icon: '🌟',
                title: 'Great Job!',
                subtitle: 'You really know your stuff!'
            };
        } else if (accuracy >= 50) {
            return {
                icon: '👍',
                title: 'Good Effort!',
                subtitle: 'Keep practicing to improve!'
            };
        } else if (accuracy >= 30) {
            return {
                icon: '📚',
                title: 'Keep Learning!',
                subtitle: 'Review the material and try again.'
            };
        } else {
            return {
                icon: '💪',
                title: 'Don\'t Give Up!',
                subtitle: 'Practice makes perfect!'
            };
        }
    }

    /**
     * Pauses the quiz
     */
    pause() {
        if (this.isActive && this.timer) {
            this.timer.pause();
        }
    }

    /**
     * Resumes the quiz
     */
    resume() {
        if (this.isActive && this.timer) {
            this.timer.resume();
        }
    }

    /**
     * Quits the quiz
     */
    quit() {
        this.timer.stop();
        this.isActive = false;
        this.isComplete = false;
    }

    /**
     * Gets progress percentage
     * @returns {number} Progress percentage
     */
    getProgress() {
        if (this.questions.length === 0) return 0;
        return Math.round((this.currentQuestionIndex / this.questions.length) * 100);
    }

    /**
     * Gets current question number (1-indexed)
     * @returns {number} Current question number
     */
    getCurrentQuestionNumber() {
        return this.currentQuestionIndex + 1;
    }

    /**
     * Checks if there are more questions
     * @returns {boolean} True if more questions exist
     */
    hasMoreQuestions() {
        return this.currentQuestionIndex < this.questions.length - 1;
    }
}