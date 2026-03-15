import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../quiz-service';
import { CommonModule } from '@angular/common';

@Component({
selector:'app-home',
standalone:true,
imports:[CommonModule],
templateUrl:'./home.html',
styleUrl:'./home.css'
})
export class Home {

constructor(
private quizService:QuizService,
private router:Router
){}

start(category:string){

this.quizService.startQuiz(category);
this.router.navigate(['/quiz']);

}

}