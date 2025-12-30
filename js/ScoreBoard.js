class ScoreBoard {
    /**
     * Creates a new ScoreBoard instance
     */
    constructor() {
        this.STORAGE_KEY = 'quizmaster_scores';
        this.MAX_ENTRIES = 50;
        this.scores = [];
        this.loadScores();
    }

    /**
     * Loads scores from localStorage
     */
    loadScores() {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            
            if (stored) {
                this.scores = JSON.parse(stored);
                
                // Validate data
                if (!Array.isArray(this.scores)) {
                    this.scores = [];
                }
            }
        } catch (error) {
            console.error('Error loading scores:', error);
            this.scores = [];
        }
    }

    /**
     * Saves scores to localStorage
     */
    saveScores() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.scores));
        } catch (error) {
            console.error('Error saving scores:', error);
        }
    }

    /**
     * Adds a new score entry
     * @param {Object} scoreData - Score data object
     * @returns {Object} Result with rank and isHighScore flag
     */
    addScore(scoreData) {
        const entry = {
            id: Date.now(),
            playerName: scoreData.playerName || 'Anonymous',
            category: scoreData.category,
            categoryName: scoreData.categoryName,
            difficulty: scoreData.difficulty,
            score: scoreData.score,
            correctAnswers: scoreData.correctAnswers,
            totalQuestions: scoreData.totalQuestions,
            accuracy: scoreData.accuracy,
            timeTaken: scoreData.timeTaken,
            bestStreak: scoreData.bestStreak,
            date: new Date().toISOString()
        };

        // Add new entry
        this.scores.push(entry);

        // Sort by score (descending)
        this.scores.sort((a, b) => b.score - a.score);

        // Keep only top entries
        if (this.scores.length > this.MAX_ENTRIES) {
            this.scores = this.scores.slice(0, this.MAX_ENTRIES);
        }

        // Save to localStorage
        this.saveScores();

        // Find rank of new entry
        const rank = this.scores.findIndex(s => s.id === entry.id) + 1;
        const isHighScore = rank <= 10;

        return {
            rank,
            isHighScore,
            entry
        };
    }

    /**
     * Gets all scores
     * @returns {Array} All score entries
     */
    getAllScores() {
        return [...this.scores];
    }

    /**
     * Gets scores filtered by category
     * @param {string} category - Category to filter by
     * @returns {Array} Filtered scores
     */
    getScoresByCategory(category) {
        if (!category || category === 'all') {
            return this.getAllScores();
        }
        
        return this.scores.filter(score => score.category === category);
    }

    /**
     * Gets top N scores
     * @param {number} count - Number of scores to get
     * @param {string} category - Optional category filter
     * @returns {Array} Top scores
     */
    getTopScores(count = 10, category = null) {
        let scores = category ? this.getScoresByCategory(category) : this.getAllScores();
        return scores.slice(0, count);
    }

    /**
     * Gets the highest score for a category
     * @param {string} category - Category to check
     * @returns {Object|null} Highest score entry or null
     */
    getHighScore(category = null) {
        const scores = category ? this.getScoresByCategory(category) : this.getAllScores();
        return scores.length > 0 ? scores[0] : null;
    }

    /**
     * Checks if a score would be a new high score
     * @param {number} score - Score to check
     * @param {string} category - Category to check
     * @returns {boolean} True if it would be a high score
     */
    isNewHighScore(score, category = null) {
        const currentHigh = this.getHighScore(category);
        return !currentHigh || score > currentHigh.score;
    }

    /**
     * Gets player's best scores
     * @param {string} playerName - Player name
     * @returns {Array} Player's scores
     */
    getPlayerScores(playerName) {
        return this.scores.filter(
            score => score.playerName.toLowerCase() === playerName.toLowerCase()
        );
    }

    /**
     * Gets player's best score
     * @param {string} playerName - Player name
     * @param {string} category - Optional category filter
     * @returns {Object|null} Player's best score or null
     */
    getPlayerBestScore(playerName, category = null) {
        let playerScores = this.getPlayerScores(playerName);
        
        if (category) {
            playerScores = playerScores.filter(s => s.category === category);
        }
        
        return playerScores.length > 0 ? playerScores[0] : null;
    }

    /**
     * Clears all scores
     */
    clearAllScores() {
        this.scores = [];
        this.saveScores();
    }

    /**
     * Clears scores for a specific category
     * @param {string} category - Category to clear
     */
    clearCategoryScores(category) {
        this.scores = this.scores.filter(score => score.category !== category);
        this.saveScores();
    }

    /**
     * Gets leaderboard statistics
     * @returns {Object} Statistics object
     */
    getStatistics() {
        if (this.scores.length === 0) {
            return {
                totalGames: 0,
                averageScore: 0,
                averageAccuracy: 0,
                topPlayer: null
            };
        }

        const totalGames = this.scores.length;
        const averageScore = Math.round(
            this.scores.reduce((sum, s) => sum + s.score, 0) / totalGames
        );
        const averageAccuracy = Math.round(
            this.scores.reduce((sum, s) => sum + s.accuracy, 0) / totalGames
        );

        // Find top player by total score
        const playerScores = {};
        this.scores.forEach(score => {
            if (!playerScores[score.playerName]) {
                playerScores[score.playerName] = 0;
            }
            playerScores[score.playerName] += score.score;
        });

        const topPlayer = Object.entries(playerScores)
            .sort((a, b) => b[1] - a[1])[0];

        return {
            totalGames,
            averageScore,
            averageAccuracy,
            topPlayer: topPlayer ? { name: topPlayer[0], totalScore: topPlayer[1] } : null
        };
    }

    /**
     * Formats time for display
     * @param {number} seconds - Time in seconds
     * @returns {string} Formatted time string
     */
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    /**
     * Formats date for display
     * @param {string} isoString - ISO date string
     * @returns {string} Formatted date
     */
    formatDate(isoString) {
        const date = new Date(isoString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }
}