import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { QuizService } from '../quiz-service';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.html'
})
export class Quiz implements OnInit {

  timer = 30;
  interval: any;

  correctAnswer = '';
  showAnswer = false;

  constructor(
    public quizService: QuizService,
    private router: Router
  ){}

  ngOnInit(){
    this.startTimer();
  }

  startTimer(){

    this.timer = 30;

    this.interval = setInterval(()=>{

      this.timer--;

      if(this.timer === 0){
        this.nextQuestion();
      }

    },1000);
  }

  selectAnswer(option:string){

    const currentQuestion =
    this.quizService.questions[this.quizService.currentQuestionIndex];

    this.correctAnswer = currentQuestion.answer;
    this.showAnswer = true;

    if(option === currentQuestion.answer){
      this.quizService.score++;
    }

    setTimeout(()=>{

      this.showAnswer = false;
      this.nextQuestion();

    },1000);

  }

  nextQuestion(){

    clearInterval(this.interval);

    this.quizService.currentQuestionIndex++;

    if(this.quizService.currentQuestionIndex >= this.quizService.questions.length){
      this.router.navigate(['/result']);
    }
    else{
      this.startTimer();
    }

  }

  getProgress(){
    return (this.quizService.currentQuestionIndex /
      this.quizService.questions.length) * 100;
  }

}