 import {
  Component,
  HostListener,
  OnInit
} from '@angular/core';

import { RouterOutlet, Router } from '@angular/router';



@Component({

  selector: 'app-root',

  standalone: true,

  imports: [RouterOutlet],

  templateUrl: './app.html',

  styleUrl: './app.css'

})

export class App implements OnInit {



  private timeout: any;



  constructor(private router: Router) {}



  ngOnInit(): void {

    this.startTimeout();
  }



  // DETECT USER ACTIVITY

  @HostListener('document:mousemove')

  @HostListener('document:keydown')

  @HostListener('document:click')

  resetTimer(): void {

    this.startTimeout();
  }



  // START TIMEOUT

  startTimeout(): void {



    clearTimeout(this.timeout);



    this.timeout = setTimeout(() => {

      alert('Session expired. Login again.');

      localStorage.clear();

      this.router.navigate(['/']);

    }, 30 * 60 * 1000);

  }

}