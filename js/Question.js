class Question {
    /**
     * Creates a new Question instance
     * @param {Object} questionData - Question data object
     * @param {number} index - Question index in the quiz
     */
    constructor(questionData, index) {
        this.id = index;
        this.text = questionData.question;
        this.options = questionData.options;
        this.correctAnswerIndex = questionData.correctAnswer;
        this.explanation = questionData.explanation || '';
        this.userAnswer = null;
        this.isAnswered = false;
        this.isCorrect = false;
        this.timeSpent = 0;
    }

    /**
     * Gets the correct answer text
     * @returns {string} Correct answer option text
     */
    getCorrectAnswer() {
        return this.options[this.correctAnswerIndex];
    }

    /**
     * Checks if the given answer is correct
     * @param {number} answerIndex - Index of the selected answer
     * @returns {boolean} True if answer is correct
     */
    checkAnswer(answerIndex) {
        this.userAnswer = answerIndex;
        this.isAnswered = true;
        this.isCorrect = answerIndex === this.correctAnswerIndex;
        return this.isCorrect;
    }

    /**
     * Sets the time spent on this question
     * @param {number} seconds - Time spent in seconds
     */
    setTimeSpent(seconds) {
        this.timeSpent = seconds;
    }

    /**
     * Gets shuffled options with tracking of correct answer
     * @returns {Object} Object containing shuffled options and new correct index
     */
    getShuffledOptions() {
        // Create array of option objects with original indices
        const optionsWithIndices = this.options.map((option, index) => ({
            text: option,
            originalIndex: index
        }));

        // Shuffle options
        for (let i = optionsWithIndices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [optionsWithIndices[i], optionsWithIndices[j]] = 
            [optionsWithIndices[j], optionsWithIndices[i]];
        }

        // Find new index of correct answer
        const newCorrectIndex = optionsWithIndices.findIndex(
            opt => opt.originalIndex === this.correctAnswerIndex
        );

        return {
            options: optionsWithIndices.map(opt => opt.text),
            correctIndex: newCorrectIndex,
            mapping: optionsWithIndices.map(opt => opt.originalIndex)
        };
    }

    /**
     * Resets the question state
     */
    reset() {
        this.userAnswer = null;
        this.isAnswered = false;
        this.isCorrect = false;
        this.timeSpent = 0;
    }

    /**
     * Gets question summary for results
     * @returns {Object} Question summary object
     */
    getSummary() {
        return {
            question: this.text,
            userAnswer: this.userAnswer !== null ? this.options[this.userAnswer] : 'Not answered',
            correctAnswer: this.getCorrectAnswer(),
            isCorrect: this.isCorrect,
            timeSpent: this.timeSpent,
            explanation: this.explanation
        };
    }
}