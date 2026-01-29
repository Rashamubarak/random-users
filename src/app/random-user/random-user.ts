import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomUserService } from '../services/random-user';

@Component({
  selector: 'app-random-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random-user.html',
  styleUrl: './random-user.css'
})
export class RandomUser {

  user: any = null;
  loading = false;

  constructor(private userService: RandomUserService) {}

  fetchUser() {
    this.loading = true;

    this.userService.getRandomUser().subscribe({
      next: (res: any) => {
        this.user = res.results[0];
        this.loading = false;
      },
      error: () => {
        alert("Failed to fetch user");
        this.loading = false;
      }
    });
  }

}
