import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuizService } from '../quiz-service';

@Component({
selector:'app-result',
standalone:true,
imports:[RouterLink],
templateUrl:'./result.html'
})
export class Result {

constructor(public quizService:QuizService){}

}