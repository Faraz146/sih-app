import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.html',
  styleUrls: ['./student-dashboard.css']
})
export class StudentDashboardComponent {

  constructor(private router: Router) {}

  startQuiz(subject: string) {
    // ✅ Navigate to quiz with subject param
    this.router.navigate(['/quiz'], { queryParams: { type: subject } });
  }
}
