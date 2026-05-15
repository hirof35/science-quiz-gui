type Genre = 'biology' | 'chemistry' | 'physics';
interface Quiz { genre: Genre; question: string; options: string[]; answerIndex: number; explanation: string; }
const genreLabels: Record<Genre, string> = { biology: '生物学 🌿', chemistry: '化学 🧪', physics: '物理学 ⚡' };

class GuiQuizGame {
  private allQuizzes: Quiz[]; private filteredQuizzes: Quiz[] = []; private currentQuestionIndex: number = 0; private score: number = 0;
  private menuScreen = document.getElementById('menu-screen')!; private quizScreen = document.getElementById('quiz-screen')!;
  private resultScreen = document.getElementById('result-screen')!; private optionsContainer = document.getElementById('options-container')!;
  private feedbackArea = document.getElementById('feedback-area')!;

  constructor(quizzes: Quiz[]) { this.allQuizzes = quizzes; this.initEvents(); }

  private initEvents(): void {
    this.menuScreen.querySelectorAll('[data-genre]').forEach(button => {
      button.addEventListener('click', (e) => {
        const genre = (e.target as HTMLButtonElement).getAttribute('data-genre');
        this.startGame(genre);
      });
    });
    document.getElementById('next-btn')!.addEventListener('click', () => { this.currentQuestionIndex++; this.askQuestion(); });
    document.getElementById('restart-btn')!.addEventListener('click', () => { this.resetToMenu(); });
  }

  private startGame(genre: string | null): void {
    if (!genre || genre === 'all') { this.filteredQuizzes = [...this.allQuizzes]; } else { this.filteredQuizzes = this.allQuizzes.filter(q => q.genre === genre); }
    this.currentQuestionIndex = 0; this.score = 0;
    this.menuScreen.classList.add('hidden'); this.quizScreen.classList.remove('hidden');
    this.askQuestion();
  }

  private askQuestion(): void {
    this.feedbackArea.classList.add('hidden'); this.optionsContainer.innerHTML = '';
    if (this.currentQuestionIndex >= this.filteredQuizzes.length) { this.showResult(); return; }
    const currentQuiz = this.filteredQuizzes[this.currentQuestionIndex];
    document.getElementById('quiz-info')!.innerText = `第 ${this.currentQuestionIndex + 1} 問 [${genreLabels[currentQuiz.genre]}]`;
    document.getElementById('question-text')!.innerText = currentQuiz.question;
    currentQuiz.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.className = 'btn'; button.style.background = '#ffffff'; button.style.color = '#333333'; button.style.border = '1px solid #ccc';
      button.innerText = `${index + 1}. ${option}`;
      button.addEventListener('click', () => this.handleAnswer(index, currentQuiz));
      this.optionsContainer.appendChild(button);
    });
  }

  private handleAnswer(selectedIndex: number, quiz: Quiz): void {
    const buttons = this.optionsContainer.querySelectorAll('button');
    buttons.forEach(btn => ((btn as HTMLButtonElement).disabled = true));
    const resultMessage = document.getElementById('result-message')!;
    if (selectedIndex === quiz.answerIndex) {
      resultMessage.innerText = '🎉 正解！'; resultMessage.style.color = '#28a745'; this.score++;
    } else {
      resultMessage.innerText = `❌ 不正解... (正解は: ${quiz.options[quiz.answerIndex]})`; resultMessage.style.color = '#dc3545';
    }
    document.getElementById('explanation-text')!.innerText = `💡 解説: ${quiz.explanation}`;
    this.feedbackArea.classList.remove('hidden');
  }

  private showResult(): void {
    this.quizScreen.classList.add('hidden'); this.resultScreen.classList.remove('hidden');
    document.getElementById('final-score')!.innerText = `あなたのスコア: ${this.score} / ${this.filteredQuizzes.length}`;
  }

  private resetToMenu(): void { this.resultScreen.classList.add('hidden'); this.menuScreen.classList.remove('hidden'); }
}

const scienceQuizzes: Quiz[] = [
  { genre: "chemistry", question: "水（H2O）を構成する元素の組み合わせで正しいものはどれ？", options: ["水素と炭素", "水素と酸素", "窒素と酸素", "塩素とナトリウム"], answerIndex: 1, explanation: "水は水素原子（H）2つと酸素原子（O）1つが結合してできています。" },
  { genre: "physics", question: "太陽系の中で最も大きい惑星はどれ？", options: ["地球", "火星", "木星", "土星"], answerIndex: 2, explanation: "木星は太陽系最大の惑星で、直径は地球の約11倍もあります。" },
  { genre: "biology", question: "植物が光を使って二酸化炭素と水から栄養分を作る働きを何という？", options: ["呼吸", "蒸散", "発酵", "光合成"], answerIndex: 3, explanation: "植物は葉緑体で光のエネルギーを利用し、光合成を行ってデンプンなどの養分を作ります。" }
];

window.addEventListener('DOMContentLoaded', () => { new GuiQuizGame(scienceQuizzes); });