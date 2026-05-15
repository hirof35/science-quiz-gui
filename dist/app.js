/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/app.ts"
/*!********************!*\
  !*** ./src/app.ts ***!
  \********************/
() {

eval("{\nconst genreLabels = { biology: '生物学 🌿', chemistry: '化学 🧪', physics: '物理学 ⚡' };\nclass GuiQuizGame {\n    allQuizzes;\n    filteredQuizzes = [];\n    currentQuestionIndex = 0;\n    score = 0;\n    menuScreen = document.getElementById('menu-screen');\n    quizScreen = document.getElementById('quiz-screen');\n    resultScreen = document.getElementById('result-screen');\n    optionsContainer = document.getElementById('options-container');\n    feedbackArea = document.getElementById('feedback-area');\n    constructor(quizzes) { this.allQuizzes = quizzes; this.initEvents(); }\n    initEvents() {\n        this.menuScreen.querySelectorAll('[data-genre]').forEach(button => {\n            button.addEventListener('click', (e) => {\n                const genre = e.target.getAttribute('data-genre');\n                this.startGame(genre);\n            });\n        });\n        document.getElementById('next-btn').addEventListener('click', () => { this.currentQuestionIndex++; this.askQuestion(); });\n        document.getElementById('restart-btn').addEventListener('click', () => { this.resetToMenu(); });\n    }\n    startGame(genre) {\n        if (!genre || genre === 'all') {\n            this.filteredQuizzes = [...this.allQuizzes];\n        }\n        else {\n            this.filteredQuizzes = this.allQuizzes.filter(q => q.genre === genre);\n        }\n        this.currentQuestionIndex = 0;\n        this.score = 0;\n        this.menuScreen.classList.add('hidden');\n        this.quizScreen.classList.remove('hidden');\n        this.askQuestion();\n    }\n    askQuestion() {\n        this.feedbackArea.classList.add('hidden');\n        this.optionsContainer.innerHTML = '';\n        if (this.currentQuestionIndex >= this.filteredQuizzes.length) {\n            this.showResult();\n            return;\n        }\n        const currentQuiz = this.filteredQuizzes[this.currentQuestionIndex];\n        document.getElementById('quiz-info').innerText = `第 ${this.currentQuestionIndex + 1} 問 [${genreLabels[currentQuiz.genre]}]`;\n        document.getElementById('question-text').innerText = currentQuiz.question;\n        currentQuiz.options.forEach((option, index) => {\n            const button = document.createElement('button');\n            button.className = 'btn';\n            button.style.background = '#ffffff';\n            button.style.color = '#333333';\n            button.style.border = '1px solid #ccc';\n            button.innerText = `${index + 1}. ${option}`;\n            button.addEventListener('click', () => this.handleAnswer(index, currentQuiz));\n            this.optionsContainer.appendChild(button);\n        });\n    }\n    handleAnswer(selectedIndex, quiz) {\n        const buttons = this.optionsContainer.querySelectorAll('button');\n        buttons.forEach(btn => (btn.disabled = true));\n        const resultMessage = document.getElementById('result-message');\n        if (selectedIndex === quiz.answerIndex) {\n            resultMessage.innerText = '🎉 正解！';\n            resultMessage.style.color = '#28a745';\n            this.score++;\n        }\n        else {\n            resultMessage.innerText = `❌ 不正解... (正解は: ${quiz.options[quiz.answerIndex]})`;\n            resultMessage.style.color = '#dc3545';\n        }\n        document.getElementById('explanation-text').innerText = `💡 解説: ${quiz.explanation}`;\n        this.feedbackArea.classList.remove('hidden');\n    }\n    showResult() {\n        this.quizScreen.classList.add('hidden');\n        this.resultScreen.classList.remove('hidden');\n        document.getElementById('final-score').innerText = `あなたのスコア: ${this.score} / ${this.filteredQuizzes.length}`;\n    }\n    resetToMenu() { this.resultScreen.classList.add('hidden'); this.menuScreen.classList.remove('hidden'); }\n}\nconst scienceQuizzes = [\n    { genre: \"chemistry\", question: \"水（H2O）を構成する元素の組み合わせで正しいものはどれ？\", options: [\"水素と炭素\", \"水素と酸素\", \"窒素と酸素\", \"塩素とナトリウム\"], answerIndex: 1, explanation: \"水は水素原子（H）2つと酸素原子（O）1つが結合してできています。\" },\n    { genre: \"physics\", question: \"太陽系の中で最も大きい惑星はどれ？\", options: [\"地球\", \"火星\", \"木星\", \"土星\"], answerIndex: 2, explanation: \"木星は太陽系最大の惑星で、直径は地球の約11倍もあります。\" },\n    { genre: \"biology\", question: \"植物が光を使って二酸化炭素と水から栄養分を作る働きを何という？\", options: [\"呼吸\", \"蒸散\", \"発酵\", \"光合成\"], answerIndex: 3, explanation: \"植物は葉緑体で光のエネルギーを利用し、光合成を行ってデンプンなどの養分を作ります。\" }\n];\nwindow.addEventListener('DOMContentLoaded', () => { new GuiQuizGame(scienceQuizzes); });\n\n\n//# sourceURL=webpack://science-quiz-gui/./src/app.ts?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/app.ts"]();
/******/ 	
/******/ })()
;