import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `<p>Dashboard Loaded! Here are your stats...</p>`,
})
export class DashboardComponent implements OnInit {
  ngOnInit() {
    console.log('Dashboard component initialized');
  }
}
