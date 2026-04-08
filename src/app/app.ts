//Name: Gustavo Miranda
//StudentID: 101488574

import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  protected readonly pageTitle = signal('COMP 3133 Lab Test 2A');
  protected readonly studentName = 'Gustavo Miranda';
  protected readonly studentId = '101488574';
}
