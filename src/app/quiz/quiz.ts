import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.html',
  styleUrls: ['./quiz.css']
})
export class QuizComponent {
  // ✅ STEM categories
  categories: string[] = ['Science', 'Technology', 'Engineering', 'Mathematics'];
  selectedCategory: string | null = null;

  // ✅ Questions grouped by category
  questions: any = {
    Science: [
      { question: 'What is the chemical symbol for water?', options: ['O2', 'H2O', 'CO2', 'HO2'], answer: 'H2O' },
      { question: 'Which planet is known as the Red Planet?', options: ['Earth', 'Venus', 'Mars', 'Jupiter'], answer: 'Mars' }
    ],
    Technology: [
      { question: 'Who is known as the father of computers?', options: ['Alan Turing', 'Charles Babbage', 'Bill Gates', 'Steve Jobs'], answer: 'Charles Babbage' },
      { question: 'What does “HTTP” stand for?', options: ['HyperText Transfer Protocol', 'High Transfer Text Program', 'HyperTool Transfer Protocol', 'Home Transfer Text Process'], answer: 'HyperText Transfer Protocol' }
    ],
    Engineering: [
      { question: 'Which branch deals with design of machines?', options: ['Civil', 'Mechanical', 'Electrical', 'Chemical'], answer: 'Mechanical' },
      { question: 'What is the SI unit of force?', options: ['Newton', 'Joule', 'Pascal', 'Watt'], answer: 'Newton' }
    ],
    Mathematics: [
      { question: 'What is the square root of 144?', options: ['10', '12', '14', '16'], answer: '12' },
      { question: 'Solve: 15 ÷ 3 + 2 × 4', options: ['11', '12', '13', '14'], answer: '11' }
    ]
  };

  currentQuestions: any[] = [];
  score: number = 0;

  // ✅ Select category → load questions
  startQuiz(category: string) {
    this.selectedCategory = category;
    this.currentQuestions = this.questions[category];
    this.score = 0;
  }

  // ✅ Check answers
  selectAnswer(qIndex: number, option: string) {
    if (option === this.currentQuestions[qIndex].answer) {
      this.score++;
    }
  }

  submitQuiz() {
    alert(`✅ You scored ${this.score} / ${this.currentQuestions.length} in ${this.selectedCategory}!`);
  }
}
