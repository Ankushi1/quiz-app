import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Quiz } from './quiz/quiz';
import { Result } from './result/result';

export const routes: Routes = [
{ path:'', component:Home },
{ path:'quiz', component:Quiz },
{ path:'result', component:Result }
];