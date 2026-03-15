 import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { QuizService } from '../quiz-service';

@Component({
selector: 'app-quiz',
standalone: true,
imports: [CommonModule],
templateUrl: './quiz.html'
})
export class Quiz {

constructor(
public quizService: QuizService,
private router: Router
){}

selectAnswer(option: string){

const currentQuestion =
this.quizService.questions[this.quizService.currentQuestionIndex];

if(option === currentQuestion.answer){
this.quizService.score++;
}

this.quizService.currentQuestionIndex++;

if(this.quizService.currentQuestionIndex >= this.quizService.questions.length){
this.router.navigate(['/result']);
}

}

getProgress(){
return (this.quizService.currentQuestionIndex /
this.quizService.questions.length) * 100;
}

}