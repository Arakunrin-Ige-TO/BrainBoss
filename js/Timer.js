class Timer {
    /**
     * Creates a new Timer instance
     * @param {number} duration - Timer duration in seconds
     * @param {Object} callbacks - Callback functions
     */
    constructor(duration, callbacks = {}) {
        this.initialDuration = duration;
        this.duration = duration;
        this.remaining = duration;
        this.intervalId = null;
        this.isRunning = false;
        
        // Callbacks
        this.onTick = callbacks.onTick || function() {};
        this.onComplete = callbacks.onComplete || function() {};
        this.onWarning = callbacks.onWarning || function() {};
        
        // DOM Elements
        this.timerText = document.getElementById('timer-text');
        this.timerProgress = document.getElementById('timer-progress');
        this.timerCircle = document.getElementById('timer-circle');
        
        // SVG circle circumference (2 * PI * radius)
        this.circumference = 283;
    }

    /**
     * Starts the timer countdown
     */
    start() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.remaining = this.duration;
        this.resetStyles();
        this.updateDisplay();
        
        this.intervalId = setInterval(() => {
            this.remaining--;
            this.updateDisplay();
            this.onTick(this.remaining);
            
            // Warning at 10 seconds
            if (this.remaining === 10 && this.remaining > 5) {
                this.timerProgress.classList.add('warning');
            }
            
            // Danger at 5 seconds
            if (this.remaining === 5) {
                this.onWarning();
                this.timerProgress.classList.remove('warning');
                this.timerProgress.classList.add('danger');
                this.timerCircle.classList.add('shake');
            }
            
            // Timer complete
            if (this.remaining <= 0) {
                this.stop();
                this.onComplete();
            }
        }, 1000);
    }

    /**
     * Stops the timer
     */
    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.isRunning = false;
    }

    /**
     * Pauses the timer
     */
    pause() {
        this.stop();
    }

    /**
     * Resumes the timer from current position
     */
    resume() {
        if (!this.isRunning && this.remaining > 0) {
            this.isRunning = true;
            
            this.intervalId = setInterval(() => {
                this.remaining--;
                this.updateDisplay();
                this.onTick(this.remaining);
                
                if (this.remaining === 10) {
                    this.timerProgress.classList.add('warning');
                }
                
                if (this.remaining === 5) {
                    this.onWarning();
                    this.timerProgress.classList.remove('warning');
                    this.timerProgress.classList.add('danger');
                    this.timerCircle.classList.add('shake');
                }
                
                if (this.remaining <= 0) {
                    this.stop();
                    this.onComplete();
                }
            }, 1000);
        }
    }

    /**
     * Resets the timer to initial duration
     */
    reset() {
        this.stop();
        this.remaining = this.duration;
        this.resetStyles();
        this.updateDisplay();
    }

    /**
     * Sets a new duration and resets
     * @param {number} newDuration - New duration in seconds
     */
    setDuration(newDuration) {
        this.duration = newDuration;
        this.initialDuration = newDuration;
        this.reset();
    }

    /**
     * Updates the visual display
     */
    updateDisplay() {
        // Update text
        if (this.timerText) {
            this.timerText.textContent = this.remaining;
        }
        
        // Update circular progress
        if (this.timerProgress) {
            const progress = this.remaining / this.duration;
            const offset = this.circumference * (1 - progress);
            this.timerProgress.style.strokeDashoffset = offset;
        }
    }

    /**
     * Resets visual styles
     */
    resetStyles() {
        if (this.timerProgress) {
            this.timerProgress.classList.remove('warning', 'danger');
            this.timerProgress.style.strokeDashoffset = 0;
        }
        
        if (this.timerCircle) {
            this.timerCircle.classList.remove('shake');
        }
    }

    /**
     * Gets time elapsed since timer started
     * @returns {number} Seconds elapsed
     */
    getElapsed() {
        return this.duration - this.remaining;
    }

    /**
     * Gets remaining time
     * @returns {number} Seconds remaining
     */
    getRemaining() {
        return this.remaining;
    }

    /**
     * Checks if timer is currently running
     * @returns {boolean} True if running
     */
    isActive() {
        return this.isRunning;
    }
}