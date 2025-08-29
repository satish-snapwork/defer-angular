import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>User Profiles</h2>
    <ul *ngIf="users.length">
      <li *ngFor="let user of users">
        <strong>{{ user.name }}</strong> - {{ user.email }}
      </li>
    </ul>
  `,
})
export class ProfileComponent implements OnInit {
  users: any[] = [];

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => console.error('Failed to load users:', err),
    });
  }
}
