import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';   // ✅ correct
import { StudentDashboardComponent } from './student-dashboard/student-dashboard';
import { QuizComponent } from './quiz/quiz';
import { LeaderboardComponent } from './leaderboard/leaderboard';
import { TeacherComponent } from './teacher/teacher';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'student-dashboard', component: StudentDashboardComponent },
  { path: 'quiz', component: QuizComponent },
  { path: 'leaderboard', component: LeaderboardComponent },
  { path: 'teacher', component: TeacherComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }  // default page
];
