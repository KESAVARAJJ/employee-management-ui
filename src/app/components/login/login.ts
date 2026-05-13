 import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';



@Component({

  selector: 'app-login',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './login.html',

  styleUrl: './login.css'

})

export class LoginComponent {



  username: string = '';



  password: string = '';



  errorMessage: string = '';



  constructor(private router: Router) {}



  login(): void {



    // USERNAME EMPTY

    if (this.username.trim() === '') {

      this.errorMessage = 'Username is required';

      return;

    }



    // PASSWORD VALIDATION

    if (this.password.length < 6) {

      this.errorMessage =
        'Password must contain minimum 6 characters';

      return;

    }



    // SUCCESS

    this.errorMessage = '';



    alert('Login Successful');



    this.router.navigate(['/dashboard']);

  }

}