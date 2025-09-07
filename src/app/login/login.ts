import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  // ✅ Declare email and password here
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  login() {
    if (this.email === 'student@test.com' && this.password === '1234') {
      this.router.navigate(['/student-dashboard']);
    } else {
      alert('Invalid email or password. Try student@test.com / 1234');
    }
  }
}
