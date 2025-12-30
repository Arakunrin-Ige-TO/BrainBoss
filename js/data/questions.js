/**
 * Question bank
 */

const QuestionBank = {
    categories: [
        {
            id: 'javascript',
            name: 'JavaScript',
            icon: '💛',
            description: 'Test your JS knowledge'
        },
        {
            id: 'html',
            name: 'HTML',
            icon: '🧡',
            description: 'Web markup basics'
        },
        {
            id: 'css',
            name: 'CSS',
            icon: '💙',
            description: 'Styling and layouts'
        },
        {
            id: 'python',
            name: 'Python',
            icon: '🐍',
            description: 'Python programming'
        },
        {
            id: 'math',
            name: 'Mathematics',
            icon: '🔢',
            description: 'Numbers and equations'
        },
        {
            id: 'english',
            name: 'English',
            icon: '📖',
            description: 'Grammar and vocabulary'
        },
        {
            id: 'physics',
            name: 'Physics',
            icon: '⚛️',
            description: 'Laws of the universe'
        },
        {
            id: 'biology',
            name: 'Biology',
            icon: '🧬',
            description: 'Study of life'
        },
        {
            id: 'general',
            name: 'General Knowledge',
            icon: '🌍',
            description: 'Random trivia'
        },
        {
            id: 'science',
            name: 'Science',
            icon: '🔬',
            description: 'Scientific facts'
        }
    ],

    questions: {
        // ==========================================
        // JAVASCRIPT QUESTIONS
        // ==========================================
        javascript: [
            {
                question: "Which company developed JavaScript?",
                options: ["Microsoft", "Netscape", "Google", "Apple"],
                correctAnswer: 1,
                explanation: "JavaScript was developed by Brendan Eich at Netscape in 1995."
            },
            {
                question: "What does 'DOM' stand for?",
                options: ["Document Object Model", "Data Object Model", "Display Object Management", "Document Oriented Model"],
                correctAnswer: 0,
                explanation: "DOM stands for Document Object Model, which represents the page structure."
            },
            {
                question: "Which keyword is used to declare a constant in JavaScript?",
                options: ["var", "let", "const", "constant"],
                correctAnswer: 2,
                explanation: "The 'const' keyword is used to declare constants that cannot be reassigned."
            },
            {
                question: "What is the output of: typeof null?",
                options: ["'null'", "'undefined'", "'object'", "'boolean'"],
                correctAnswer: 2,
                explanation: "Due to a historical bug in JavaScript, typeof null returns 'object'."
            },
            {
                question: "Which method adds an element to the end of an array?",
                options: ["push()", "pop()", "shift()", "unshift()"],
                correctAnswer: 0,
                explanation: "The push() method adds elements to the end of an array."
            },
            {
                question: "What does '===' operator check?",
                options: ["Value only", "Type only", "Value and type", "Reference"],
                correctAnswer: 2,
                explanation: "The strict equality operator (===) checks both value and type."
            },
            {
                question: "Which is NOT a JavaScript data type?",
                options: ["String", "Boolean", "Float", "Symbol"],
                correctAnswer: 2,
                explanation: "JavaScript uses 'Number' for all numeric values, not separate Float type."
            },
            {
                question: "What is a closure in JavaScript?",
                options: ["A syntax error", "A function with access to outer scope", "A loop structure", "A class method"],
                correctAnswer: 1,
                explanation: "A closure is a function that has access to variables from its outer scope."
            },
            {
                question: "Which method converts JSON string to JavaScript object?",
                options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toObject()"],
                correctAnswer: 0,
                explanation: "JSON.parse() converts a JSON string into a JavaScript object."
            },
            {
                question: "What is the result of: 2 + '2'?",
                options: ["4", "'22'", "22", "NaN"],
                correctAnswer: 1,
                explanation: "JavaScript converts the number to string and concatenates, resulting in '22'."
            },
            {
                question: "Which array method creates a new array with filtered elements?",
                options: ["map()", "filter()", "reduce()", "forEach()"],
                correctAnswer: 1,
                explanation: "filter() creates a new array with elements that pass the test."
            },
            {
                question: "What is 'NaN' in JavaScript?",
                options: ["Not a Number", "Null and Nothing", "New Array Number", "Negative Number"],
                correctAnswer: 0,
                explanation: "NaN stands for 'Not a Number' and represents an invalid numeric result."
            },
            {
                question: "Which keyword creates a new object instance?",
                options: ["this", "new", "create", "instance"],
                correctAnswer: 1,
                explanation: "The 'new' keyword is used to create instances of objects."
            },
            {
                question: "What does 'async/await' handle in JavaScript?",
                options: ["Synchronous code", "Asynchronous operations", "Error handling", "Variable declaration"],
                correctAnswer: 1,
                explanation: "async/await is used to handle asynchronous operations in a cleaner way."
            },
            {
                question: "Which is the correct way to write a comment in JavaScript?",
                options: ["<!-- comment -->", "// comment", "** comment **", "# comment"],
                correctAnswer: 1,
                explanation: "Single-line comments in JavaScript use // syntax."
            }
        ],

        // ==========================================
        // HTML QUESTIONS
        // ==========================================
        html: [
            {
                question: "What does HTML stand for?",
                options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
                correctAnswer: 0,
                explanation: "HTML stands for Hyper Text Markup Language."
            },
            {
                question: "Which tag is used for the largest heading?",
                options: ["<heading>", "<h6>", "<h1>", "<head>"],
                correctAnswer: 2,
                explanation: "<h1> is the largest heading tag, with <h6> being the smallest."
            },
            {
                question: "Which attribute specifies the URL for a link?",
                options: ["src", "href", "link", "url"],
                correctAnswer: 1,
                explanation: "The 'href' attribute specifies the URL for anchor (<a>) tags."
            },
            {
                question: "Which tag is used for an unordered list?",
                options: ["<ol>", "<ul>", "<li>", "<list>"],
                correctAnswer: 1,
                explanation: "<ul> creates an unordered (bulleted) list."
            },
            {
                question: "Which is the correct HTML element for inserting a line break?",
                options: ["<break>", "<lb>", "<br>", "<newline>"],
                correctAnswer: 2,
                explanation: "<br> is the correct tag for inserting a line break."
            },
            {
                question: "Which HTML attribute is used to define inline styles?",
                options: ["class", "styles", "style", "css"],
                correctAnswer: 2,
                explanation: "The 'style' attribute is used for inline CSS styling."
            },
            {
                question: "Which tag is used to define an image in HTML?",
                options: ["<image>", "<img>", "<pic>", "<photo>"],
                correctAnswer: 1,
                explanation: "<img> is the correct tag for embedding images."
            },
            {
                question: "Which element is used for the main content of an HTML document?",
                options: ["<content>", "<main>", "<body>", "<section>"],
                correctAnswer: 2,
                explanation: "<body> contains the main content visible on the page."
            },
            {
                question: "Which input type is used for password fields?",
                options: ["text", "password", "hidden", "secret"],
                correctAnswer: 1,
                explanation: "type='password' creates a password input that hides characters."
            },
            {
                question: "Which tag is used to create a table row?",
                options: ["<tr>", "<td>", "<row>", "<table-row>"],
                correctAnswer: 0,
                explanation: "<tr> defines a table row in HTML."
            },
            {
                question: "What is the correct HTML for creating a hyperlink?",
                options: ["<a url='...'>", "<a href='...'>", "<link href='...'>", "<hyperlink='...'>"],
                correctAnswer: 1,
                explanation: "<a href='url'>text</a> is the correct syntax for hyperlinks."
            },
            {
                question: "Which tag is used for semantic navigation?",
                options: ["<navigation>", "<nav>", "<menu>", "<links>"],
                correctAnswer: 1,
                explanation: "<nav> is the semantic HTML5 element for navigation sections."
            }
        ],

        // ==========================================
        // CSS QUESTIONS
        // ==========================================
        css: [
            {
                question: "What does CSS stand for?",
                options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
                correctAnswer: 1,
                explanation: "CSS stands for Cascading Style Sheets."
            },
            {
                question: "Which property changes the text color?",
                options: ["text-color", "font-color", "color", "foreground"],
                correctAnswer: 2,
                explanation: "The 'color' property is used to change text color."
            },
            {
                question: "Which property is used to change the background color?",
                options: ["bgcolor", "background-color", "color", "bg-color"],
                correctAnswer: 1,
                explanation: "background-color sets the background color of an element."
            },
            {
                question: "How do you select an element with id 'header'?",
                options: [".header", "#header", "header", "*header"],
                correctAnswer: 1,
                explanation: "The # symbol is used to select elements by their id."
            },
            {
                question: "How do you select elements with class 'intro'?",
                options: ["#intro", ".intro", "intro", "*intro"],
                correctAnswer: 1,
                explanation: "The . (dot) symbol is used to select elements by class."
            },
            {
                question: "Which property controls the text size?",
                options: ["text-size", "font-size", "text-style", "font-style"],
                correctAnswer: 1,
                explanation: "font-size is used to control the size of text."
            },
            {
                question: "Which CSS property controls the space between elements?",
                options: ["spacing", "margin", "padding", "border"],
                correctAnswer: 1,
                explanation: "margin controls the space outside an element's border."
            },
            {
                question: "What is the default value of position property?",
                options: ["relative", "absolute", "fixed", "static"],
                correctAnswer: 3,
                explanation: "Elements have position: static by default."
            },
            {
                question: "Which property makes text bold?",
                options: ["font-style", "text-weight", "font-weight", "text-bold"],
                correctAnswer: 2,
                explanation: "font-weight: bold makes text bold."
            },
            {
                question: "Which display value hides an element completely?",
                options: ["hidden", "invisible", "none", "collapse"],
                correctAnswer: 2,
                explanation: "display: none removes the element from the layout entirely."
            },
            {
                question: "Which property creates rounded corners?",
                options: ["corner-radius", "border-radius", "round-corner", "border-round"],
                correctAnswer: 1,
                explanation: "border-radius creates rounded corners on elements."
            },
            {
                question: "What does 'flex' stand for in CSS?",
                options: ["Flexible Box", "Flex Container", "Flexibility", "Flexing Layout"],
                correctAnswer: 0,
                explanation: "Flexbox is short for Flexible Box Layout."
            }
        ],

        // ==========================================
        // PYTHON QUESTIONS
        // ==========================================
        python: [
            {
                question: "Who created Python?",
                options: ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"],
                correctAnswer: 1,
                explanation: "Python was created by Guido van Rossum in 1991."
            },
            {
                question: "Which keyword is used to define a function in Python?",
                options: ["function", "func", "def", "define"],
                correctAnswer: 2,
                explanation: "'def' keyword is used to define functions in Python."
            },
            {
                question: "What is the output of: print(type([]))?",
                options: ["<class 'array'>", "<class 'list'>", "<class 'tuple'>", "<class 'set'>"],
                correctAnswer: 1,
                explanation: "[] creates an empty list in Python."
            },
            {
                question: "Which method adds an item to a list?",
                options: ["add()", "push()", "append()", "insert()"],
                correctAnswer: 2,
                explanation: "append() adds an item to the end of a list."
            },
            {
                question: "How do you start a comment in Python?",
                options: ["//", "/*", "#", "--"],
                correctAnswer: 2,
                explanation: "Python uses # for single-line comments."
            },
            {
                question: "Which is NOT a valid Python data type?",
                options: ["list", "dictionary", "array", "tuple"],
                correctAnswer: 2,
                explanation: "Python uses 'list' instead of 'array' as a built-in type."
            },
            {
                question: "What does 'len()' function return?",
                options: ["Data type", "Length/count", "Last element", "First element"],
                correctAnswer: 1,
                explanation: "len() returns the number of items in an object."
            },
            {
                question: "Which loop is used to iterate over a sequence?",
                options: ["while", "for", "do-while", "foreach"],
                correctAnswer: 1,
                explanation: "'for' loop is commonly used to iterate over sequences in Python."
            },
            {
                question: "What is the correct file extension for Python files?",
                options: [".python", ".pt", ".py", ".pyt"],
                correctAnswer: 2,
                explanation: "Python files use the .py extension."
            },
            {
                question: "Which keyword is used to handle exceptions?",
                options: ["catch", "except", "handle", "error"],
                correctAnswer: 1,
                explanation: "Python uses 'except' to handle exceptions in try blocks."
            },
            {
                question: "What is a dictionary in Python?",
                options: ["Ordered list", "Key-value pairs", "Set of numbers", "Text file"],
                correctAnswer: 1,
                explanation: "A dictionary stores data as key-value pairs."
            },
            {
                question: "Which operator is used for exponentiation?",
                options: ["^", "**", "exp", "//"],
                correctAnswer: 1,
                explanation: "** is used for exponentiation (e.g., 2**3 = 8)."
            }
        ],

        // ==========================================
        // MATHEMATICS QUESTIONS (20 Questions)
        // ==========================================
        math: [
            {
                question: "What is the value of π (pi) to two decimal places?",
                options: ["3.14", "3.16", "3.12", "3.18"],
                correctAnswer: 0,
                explanation: "Pi (π) is approximately 3.14159, rounded to 3.14."
            },
            {
                question: "What is the square root of 144?",
                options: ["11", "12", "13", "14"],
                correctAnswer: 1,
                explanation: "12 × 12 = 144, so √144 = 12."
            },
            {
                question: "What is 15% of 200?",
                options: ["25", "30", "35", "40"],
                correctAnswer: 1,
                explanation: "15% of 200 = (15/100) × 200 = 30."
            },
            {
                question: "What is the sum of angles in a triangle?",
                options: ["90°", "180°", "270°", "360°"],
                correctAnswer: 1,
                explanation: "The sum of interior angles in any triangle is always 180°."
            },
            {
                question: "What is 7 factorial (7!)?",
                options: ["720", "5040", "40320", "362880"],
                correctAnswer: 1,
                explanation: "7! = 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5040."
            },
            {
                question: "What is the value of 2⁵?",
                options: ["16", "32", "64", "128"],
                correctAnswer: 1,
                explanation: "2⁵ = 2 × 2 × 2 × 2 × 2 = 32."
            },
            {
                question: "What is the formula for the area of a circle?",
                options: ["πr", "2πr", "πr²", "2πr²"],
                correctAnswer: 2,
                explanation: "The area of a circle is πr², where r is the radius."
            },
            {
                question: "What is the next prime number after 7?",
                options: ["8", "9", "10", "11"],
                correctAnswer: 3,
                explanation: "11 is the next prime number after 7 (8, 9, 10 are not prime)."
            },
            {
                question: "What is the slope of a horizontal line?",
                options: ["0", "1", "Undefined", "-1"],
                correctAnswer: 0,
                explanation: "A horizontal line has no rise, so its slope is 0."
            },
            {
                question: "What is 3/4 expressed as a decimal?",
                options: ["0.25", "0.50", "0.75", "0.80"],
                correctAnswer: 2,
                explanation: "3 ÷ 4 = 0.75."
            },
            {
                question: "What is the Pythagorean theorem?",
                options: ["a + b = c", "a² + b² = c²", "a × b = c", "a² - b² = c²"],
                correctAnswer: 1,
                explanation: "The Pythagorean theorem states a² + b² = c² for right triangles."
            },
            {
                question: "What is the value of log₁₀(100)?",
                options: ["1", "2", "10", "100"],
                correctAnswer: 1,
                explanation: "log₁₀(100) = 2 because 10² = 100."
            },
            {
                question: "What is the LCM of 4 and 6?",
                options: ["2", "12", "24", "36"],
                correctAnswer: 1,
                explanation: "The Least Common Multiple of 4 and 6 is 12."
            },
            {
                question: "What is the GCD (HCF) of 18 and 24?",
                options: ["2", "3", "6", "12"],
                correctAnswer: 2,
                explanation: "The Greatest Common Divisor of 18 and 24 is 6."
            },
            {
                question: "What is (-3) × (-4)?",
                options: ["-12", "-7", "7", "12"],
                correctAnswer: 3,
                explanation: "A negative times a negative equals a positive: (-3) × (-4) = 12."
            },
            {
                question: "What is the perimeter of a square with side 5 cm?",
                options: ["10 cm", "15 cm", "20 cm", "25 cm"],
                correctAnswer: 2,
                explanation: "Perimeter of a square = 4 × side = 4 × 5 = 20 cm."
            },
            {
                question: "What is the value of sin(90°)?",
                options: ["0", "0.5", "1", "Undefined"],
                correctAnswer: 2,
                explanation: "sin(90°) = 1."
            },
            {
                question: "What is 25% expressed as a fraction?",
                options: ["1/2", "1/3", "1/4", "1/5"],
                correctAnswer: 2,
                explanation: "25% = 25/100 = 1/4."
            },
            {
                question: "What is the volume of a cube with side 3 cm?",
                options: ["9 cm³", "18 cm³", "27 cm³", "36 cm³"],
                correctAnswer: 2,
                explanation: "Volume of a cube = side³ = 3³ = 27 cm³."
            },
            {
                question: "What is the quadratic formula used to solve?",
                options: ["Linear equations", "Quadratic equations", "Cubic equations", "Exponential equations"],
                correctAnswer: 1,
                explanation: "The quadratic formula solves equations of the form ax² + bx + c = 0."
            }
        ],

        // ==========================================
        // ENGLISH QUESTIONS (20 Questions)
        // ==========================================
        english: [
            {
                question: "Which word is a noun?",
                options: ["Run", "Beautiful", "Happiness", "Quickly"],
                correctAnswer: 2,
                explanation: "'Happiness' is a noun (a thing/concept). 'Run' is a verb, 'Beautiful' is an adjective, 'Quickly' is an adverb."
            },
            {
                question: "What is the past tense of 'go'?",
                options: ["Goed", "Gone", "Went", "Going"],
                correctAnswer: 2,
                explanation: "'Go' is an irregular verb. Its past tense is 'went'."
            },
            {
                question: "Which sentence is grammatically correct?",
                options: ["She don't like apples.", "She doesn't likes apples.", "She doesn't like apples.", "She not like apples."],
                correctAnswer: 2,
                explanation: "'Doesn't' is used with third person singular, followed by base form 'like'."
            },
            {
                question: "What is a synonym for 'happy'?",
                options: ["Sad", "Joyful", "Angry", "Tired"],
                correctAnswer: 1,
                explanation: "'Joyful' means the same as 'happy' - both express positive emotions."
            },
            {
                question: "What is an antonym for 'large'?",
                options: ["Big", "Huge", "Small", "Giant"],
                correctAnswer: 2,
                explanation: "'Small' is the opposite of 'large'."
            },
            {
                question: "Which word is spelled correctly?",
                options: ["Recieve", "Receive", "Receve", "Receeve"],
                correctAnswer: 1,
                explanation: "'Receive' follows the 'i before e, except after c' rule."
            },
            {
                question: "What type of word is 'quickly'?",
                options: ["Noun", "Verb", "Adjective", "Adverb"],
                correctAnswer: 3,
                explanation: "'Quickly' is an adverb - it describes how an action is performed."
            },
            {
                question: "Which is a compound sentence?",
                options: ["I like pizza.", "I like pizza, and she likes pasta.", "The big red ball.", "Running fast."],
                correctAnswer: 1,
                explanation: "A compound sentence has two independent clauses joined by a conjunction."
            },
            {
                question: "What is the plural of 'child'?",
                options: ["Childs", "Children", "Childes", "Child's"],
                correctAnswer: 1,
                explanation: "'Child' has an irregular plural form: 'children'."
            },
            {
                question: "Which punctuation ends a question?",
                options: ["Period (.)", "Comma (,)", "Question mark (?)", "Exclamation mark (!)"],
                correctAnswer: 2,
                explanation: "Questions end with a question mark (?)."
            },
            {
                question: "What is the comparative form of 'good'?",
                options: ["Gooder", "More good", "Better", "Best"],
                correctAnswer: 2,
                explanation: "'Good' is irregular: good → better → best."
            },
            {
                question: "Which sentence uses the correct pronoun?",
                options: ["Him went to the store.", "He went to the store.", "His went to the store.", "Her went to the store."],
                correctAnswer: 1,
                explanation: "'He' is the subject pronoun; 'him' is the object pronoun."
            },
            {
                question: "What is a verb?",
                options: ["A naming word", "An action word", "A describing word", "A joining word"],
                correctAnswer: 1,
                explanation: "A verb is an action word that describes what someone or something does."
            },
            {
                question: "Which word is an adjective in: 'The tall man walked'?",
                options: ["The", "Tall", "Man", "Walked"],
                correctAnswer: 1,
                explanation: "'Tall' is an adjective describing the noun 'man'."
            },
            {
                question: "What does 'benevolent' mean?",
                options: ["Evil", "Kind", "Lazy", "Angry"],
                correctAnswer: 1,
                explanation: "'Benevolent' means well-meaning, kind, and charitable."
            },
            {
                question: "Which is the correct contraction for 'they are'?",
                options: ["Their", "There", "They're", "Theyre"],
                correctAnswer: 2,
                explanation: "'They're' is the contraction of 'they are'."
            },
            {
                question: "What is a simile?",
                options: ["A type of poem", "A comparison using 'like' or 'as'", "A rhyming word", "A long sentence"],
                correctAnswer: 1,
                explanation: "A simile compares two things using 'like' or 'as' (e.g., 'brave as a lion')."
            },
            {
                question: "Which word is a preposition?",
                options: ["Run", "Under", "Happy", "She"],
                correctAnswer: 1,
                explanation: "'Under' is a preposition showing position or location."
            },
            {
                question: "What is the superlative form of 'tall'?",
                options: ["Taller", "More tall", "Tallest", "Most tall"],
                correctAnswer: 2,
                explanation: "For short adjectives, add '-est' for superlative: tall → tallest."
            },
            {
                question: "Which sentence is in passive voice?",
                options: ["The cat chased the mouse.", "The mouse was chased by the cat.", "The cat is running.", "She ate dinner."],
                correctAnswer: 1,
                explanation: "Passive voice: the subject receives the action (mouse was chased)."
            }
        ],

        // ==========================================
        // PHYSICS QUESTIONS (20 Questions)
        // ==========================================
        physics: [
            {
                question: "What is the SI unit of force?",
                options: ["Joule", "Watt", "Newton", "Pascal"],
                correctAnswer: 2,
                explanation: "The Newton (N) is the SI unit of force, named after Isaac Newton."
            },
            {
                question: "What is the speed of light in vacuum?",
                options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "3 × 10⁴ m/s"],
                correctAnswer: 1,
                explanation: "Light travels at approximately 3 × 10⁸ meters per second in vacuum."
            },
            {
                question: "What does E = mc² represent?",
                options: ["Newton's Law", "Mass-Energy Equivalence", "Ohm's Law", "Coulomb's Law"],
                correctAnswer: 1,
                explanation: "Einstein's famous equation shows that mass and energy are equivalent."
            },
            {
                question: "What is the SI unit of electrical resistance?",
                options: ["Volt", "Ampere", "Ohm", "Watt"],
                correctAnswer: 2,
                explanation: "Electrical resistance is measured in Ohms (Ω)."
            },
            {
                question: "What type of energy does a moving car have?",
                options: ["Potential energy", "Kinetic energy", "Chemical energy", "Nuclear energy"],
                correctAnswer: 1,
                explanation: "A moving object possesses kinetic energy due to its motion."
            },
            {
                question: "What is Newton's First Law also called?",
                options: ["Law of Acceleration", "Law of Inertia", "Law of Action-Reaction", "Law of Gravity"],
                correctAnswer: 1,
                explanation: "Newton's First Law is the Law of Inertia - objects resist changes in motion."
            },
            {
                question: "What is the acceleration due to gravity on Earth?",
                options: ["8.9 m/s²", "9.8 m/s²", "10.8 m/s²", "11.8 m/s²"],
                correctAnswer: 1,
                explanation: "The acceleration due to gravity on Earth is approximately 9.8 m/s²."
            },
            {
                question: "Which color of light has the longest wavelength?",
                options: ["Violet", "Blue", "Green", "Red"],
                correctAnswer: 3,
                explanation: "Red light has the longest wavelength in the visible spectrum."
            },
            {
                question: "What is the unit of power?",
                options: ["Joule", "Newton", "Watt", "Volt"],
                correctAnswer: 2,
                explanation: "Power is measured in Watts (W), where 1 W = 1 J/s."
            },
            {
                question: "What happens to light when it passes through a prism?",
                options: ["It disappears", "It disperses into colors", "It speeds up", "It becomes invisible"],
                correctAnswer: 1,
                explanation: "White light disperses into its component colors (spectrum) through a prism."
            },
            {
                question: "What is the formula for velocity?",
                options: ["v = d × t", "v = d / t", "v = d + t", "v = d - t"],
                correctAnswer: 1,
                explanation: "Velocity equals distance divided by time (v = d/t)."
            },
            {
                question: "What is the SI unit of frequency?",
                options: ["Hertz", "Decibel", "Meter", "Second"],
                correctAnswer: 0,
                explanation: "Frequency is measured in Hertz (Hz), which is cycles per second."
            },
            {
                question: "Which law states 'For every action, there is an equal and opposite reaction'?",
                options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Conservation"],
                correctAnswer: 2,
                explanation: "Newton's Third Law describes action-reaction pairs."
            },
            {
                question: "What is the formula for force?",
                options: ["F = m + a", "F = m × a", "F = m / a", "F = m - a"],
                correctAnswer: 1,
                explanation: "Force equals mass times acceleration (F = ma)."
            },
            {
                question: "What type of wave is sound?",
                options: ["Transverse wave", "Longitudinal wave", "Electromagnetic wave", "Standing wave"],
                correctAnswer: 1,
                explanation: "Sound is a longitudinal wave - particles vibrate parallel to wave direction."
            },
            {
                question: "What is absolute zero in Celsius?",
                options: ["-173.15°C", "-273.15°C", "-373.15°C", "0°C"],
                correctAnswer: 1,
                explanation: "Absolute zero is -273.15°C (0 Kelvin), the lowest possible temperature."
            },
            {
                question: "What is the charge of an electron?",
                options: ["Positive", "Negative", "Neutral", "Variable"],
                correctAnswer: 1,
                explanation: "Electrons carry a negative electrical charge."
            },
            {
                question: "What is the unit of work?",
                options: ["Newton", "Watt", "Joule", "Pascal"],
                correctAnswer: 2,
                explanation: "Work is measured in Joules (J), where 1 J = 1 N·m."
            },
            {
                question: "What is the principle behind hydraulic machines?",
                options: ["Archimedes' Principle", "Pascal's Principle", "Bernoulli's Principle", "Newton's Principle"],
                correctAnswer: 1,
                explanation: "Pascal's Principle states pressure applied to a confined fluid is transmitted equally."
            },
            {
                question: "What causes objects to fall to the ground?",
                options: ["Magnetism", "Friction", "Gravity", "Electricity"],
                correctAnswer: 2,
                explanation: "Gravity is the force that attracts objects toward Earth's center."
            }
        ],

        // ==========================================
        // BIOLOGY QUESTIONS (20 Questions)
        // ==========================================
        biology: [
            {
                question: "What is the powerhouse of the cell?",
                options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
                correctAnswer: 2,
                explanation: "Mitochondria produce ATP, the cell's energy currency."
            },
            {
                question: "What is the basic unit of life?",
                options: ["Atom", "Molecule", "Cell", "Organ"],
                correctAnswer: 2,
                explanation: "The cell is the basic structural and functional unit of all living organisms."
            },
            {
                question: "What is DNA's full name?",
                options: ["Deoxyribonucleic Acid", "Diribonucleic Acid", "Deoxyribose Acid", "Dinucleic Acid"],
                correctAnswer: 0,
                explanation: "DNA stands for Deoxyribonucleic Acid."
            },
            {
                question: "Which organ pumps blood throughout the body?",
                options: ["Lungs", "Brain", "Heart", "Liver"],
                correctAnswer: 2,
                explanation: "The heart is a muscular organ that pumps blood throughout the circulatory system."
            },
            {
                question: "What process do plants use to make food?",
                options: ["Respiration", "Digestion", "Photosynthesis", "Fermentation"],
                correctAnswer: 2,
                explanation: "Photosynthesis converts sunlight, water, and CO₂ into glucose and oxygen."
            },
            {
                question: "How many chromosomes do humans have?",
                options: ["23", "44", "46", "48"],
                correctAnswer: 2,
                explanation: "Humans have 46 chromosomes (23 pairs) in each cell."
            },
            {
                question: "What is the largest organ in the human body?",
                options: ["Liver", "Brain", "Heart", "Skin"],
                correctAnswer: 3,
                explanation: "The skin is the largest organ, covering about 2 square meters."
            },
            {
                question: "Which blood cells fight infection?",
                options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"],
                correctAnswer: 1,
                explanation: "White blood cells (leukocytes) are part of the immune system."
            },
            {
                question: "What is the function of the lungs?",
                options: ["Pump blood", "Digest food", "Gas exchange", "Filter waste"],
                correctAnswer: 2,
                explanation: "Lungs exchange oxygen and carbon dioxide between air and blood."
            },
            {
                question: "What is the study of plants called?",
                options: ["Zoology", "Botany", "Ecology", "Anatomy"],
                correctAnswer: 1,
                explanation: "Botany is the scientific study of plants."
            },
            {
                question: "Which organelle contains genetic material?",
                options: ["Ribosome", "Nucleus", "Vacuole", "Lysosome"],
                correctAnswer: 1,
                explanation: "The nucleus contains DNA, the cell's genetic material."
            },
            {
                question: "What is the process of cell division called?",
                options: ["Meiosis only", "Mitosis only", "Mitosis and Meiosis", "Photosynthesis"],
                correctAnswer: 2,
                explanation: "Cells divide through mitosis (body cells) and meiosis (sex cells)."
            },
            {
                question: "What carries oxygen in red blood cells?",
                options: ["Hemoglobin", "Plasma", "Platelets", "Antibodies"],
                correctAnswer: 0,
                explanation: "Hemoglobin is the protein that binds and carries oxygen."
            },
            {
                question: "What is the function of the kidneys?",
                options: ["Produce insulin", "Filter blood and produce urine", "Digest proteins", "Pump blood"],
                correctAnswer: 1,
                explanation: "Kidneys filter waste products from blood and produce urine."
            },
            {
                question: "Which vitamin is produced when skin is exposed to sunlight?",
                options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
                correctAnswer: 3,
                explanation: "Vitamin D is synthesized in the skin when exposed to UV light."
            },
            {
                question: "What is taxonomy?",
                options: ["Study of taxes", "Classification of organisms", "Study of cells", "Study of genes"],
                correctAnswer: 1,
                explanation: "Taxonomy is the science of naming and classifying organisms."
            },
            {
                question: "What type of blood vessel carries blood away from the heart?",
                options: ["Veins", "Arteries", "Capillaries", "Venules"],
                correctAnswer: 1,
                explanation: "Arteries carry oxygenated blood away from the heart (except pulmonary artery)."
            },
            {
                question: "What is the main function of the small intestine?",
                options: ["Store food", "Absorb nutrients", "Produce bile", "Filter blood"],
                correctAnswer: 1,
                explanation: "The small intestine absorbs nutrients from digested food into the bloodstream."
            },
            {
                question: "Which part of the brain controls balance and coordination?",
                options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
                correctAnswer: 1,
                explanation: "The cerebellum coordinates voluntary movements and balance."
            },
            {
                question: "What is an ecosystem?",
                options: ["A single organism", "A community of organisms and their environment", "A type of cell", "A body system"],
                correctAnswer: 1,
                explanation: "An ecosystem includes all living organisms and their physical environment interacting together."
            }
        ],

        // ==========================================
        // GENERAL KNOWLEDGE QUESTIONS
        // ==========================================
        general: [
            {
                question: "What is the capital of Japan?",
                options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
                correctAnswer: 2,
                explanation: "Tokyo is the capital city of Japan."
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correctAnswer: 1,
                explanation: "Mars is called the Red Planet due to its reddish appearance."
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correctAnswer: 2,
                explanation: "Leonardo da Vinci painted the Mona Lisa in the early 1500s."
            },
            {
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                correctAnswer: 3,
                explanation: "The Pacific Ocean is the largest and deepest ocean."
            },
            {
                question: "How many continents are there?",
                options: ["5", "6", "7", "8"],
                correctAnswer: 2,
                explanation: "There are 7 continents on Earth."
            },
            {
                question: "Which element has the chemical symbol 'O'?",
                options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
                correctAnswer: 1,
                explanation: "O is the chemical symbol for Oxygen."
            },
            {
                question: "In which year did World War II end?",
                options: ["1943", "1944", "1945", "1946"],
                correctAnswer: 2,
                explanation: "World War II ended in 1945."
            },
            {
                question: "What is the largest mammal in the world?",
                options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correctAnswer: 1,
                explanation: "The Blue Whale is the largest mammal ever known to exist."
            },
            {
                question: "Which country is known as the Land of the Rising Sun?",
                options: ["China", "South Korea", "Japan", "Thailand"],
                correctAnswer: 2,
                explanation: "Japan is called the Land of the Rising Sun."
            },
            {
                question: "What is the hardest natural substance on Earth?",
                options: ["Gold", "Iron", "Diamond", "Platinum"],
                correctAnswer: 2,
                explanation: "Diamond is the hardest known natural material."
            },
            {
                question: "How many bones are in the adult human body?",
                options: ["186", "206", "226", "246"],
                correctAnswer: 1,
                explanation: "An adult human body has 206 bones."
            },
            {
                question: "Which gas do plants absorb from the atmosphere?",
                options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                correctAnswer: 2,
                explanation: "Plants absorb Carbon Dioxide for photosynthesis."
            }
        ],

        // ==========================================
        // SCIENCE QUESTIONS
        // ==========================================
        science: [
            {
                question: "What is the chemical formula for water?",
                options: ["HO2", "H2O", "OH2", "O2H"],
                correctAnswer: 1,
                explanation: "Water is composed of 2 hydrogen atoms and 1 oxygen atom (H2O)."
            },
            {
                question: "What is the speed of light?",
                options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1,000,000 km/s"],
                correctAnswer: 0,
                explanation: "Light travels at approximately 300,000 kilometers per second."
            },
            {
                question: "What is the powerhouse of the cell?",
                options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"],
                correctAnswer: 2,
                explanation: "Mitochondria are called the powerhouse of the cell."
            },
            {
                question: "Which planet has the most moons?",
                options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                correctAnswer: 1,
                explanation: "Saturn has the most confirmed moons (over 140)."
            },
            {
                question: "What is the atomic number of Carbon?",
                options: ["4", "6", "8", "12"],
                correctAnswer: 1,
                explanation: "Carbon has 6 protons, giving it an atomic number of 6."
            },
            {
                question: "Which blood type is the universal donor?",
                options: ["A+", "B+", "AB+", "O-"],
                correctAnswer: 3,
                explanation: "O- can be donated to all blood types."
            },
            {
                question: "What is the largest organ in the human body?",
                options: ["Heart", "Liver", "Skin", "Brain"],
                correctAnswer: 2,
                explanation: "Skin is the largest organ of the human body."
            },
            {
                question: "What gas makes up most of Earth's atmosphere?",
                options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
                correctAnswer: 2,
                explanation: "Nitrogen makes up about 78% of Earth's atmosphere."
            },
            {
                question: "What is Newton's First Law also known as?",
                options: ["Law of Gravity", "Law of Motion", "Law of Inertia", "Law of Force"],
                correctAnswer: 2,
                explanation: "Newton's First Law is the Law of Inertia."
            },
            {
                question: "Which vitamin is produced when skin is exposed to sunlight?",
                options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E"],
                correctAnswer: 2,
                explanation: "Vitamin D is synthesized when skin is exposed to sunlight."
            },
            {
                question: "What is the pH of pure water?",
                options: ["5", "7", "9", "14"],
                correctAnswer: 1,
                explanation: "Pure water has a neutral pH of 7."
            },
            {
                question: "How many chromosomes do humans have?",
                options: ["23", "46", "44", "48"],
                correctAnswer: 1,
                explanation: "Humans have 46 chromosomes (23 pairs)."
            }
        ]
    },

    /**
     * Gets questions for a specific category
     * @param {string} categoryId - Category identifier
     * @returns {Array} Array of questions
     */
    getQuestionsByCategory: function(categoryId) {
        return this.questions[categoryId] || [];
    },

    /**
     * Gets all available categories
     * @returns {Array} Array of category objects
     */
    getCategories: function() {
        return this.categories.map(cat => ({
            ...cat,
            questionCount: this.questions[cat.id]?.length || 0
        }));
    },

    /**
     * Gets a random selection of questions from a category
     * @param {string} categoryId - Category identifier
     * @param {number} count - Number of questions to get
     * @returns {Array} Array of randomly selected questions
     */
    getRandomQuestions: function(categoryId, count = 10) {
        const questions = [...this.getQuestionsByCategory(categoryId)];
        
        // Shuffle using Fisher-Yates algorithm
        for (let i = questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [questions[i], questions[j]] = [questions[j], questions[i]];
        }
        
        return questions.slice(0, count);
    },

    /**
     * Gets total question count across all categories
     * @returns {number} Total questions
     */
    getTotalQuestionCount: function() {
        return Object.values(this.questions).reduce((total, categoryQuestions) => {
            return total + categoryQuestions.length;
        }, 0);
    },

    /**
     * Gets questions by difficulty (based on category)
     * @param {string} categoryId - Category identifier
     * @param {string} difficulty - Difficulty level
     * @returns {Array} Filtered questions
     */
    getQuestionsByDifficulty: function(categoryId, difficulty) {
        // For now, return all questions as difficulty is time-based
        // This could be extended to filter questions by a difficulty property
        return this.getQuestionsByCategory(categoryId);
    }
};