//Name: Gustavo Miranda
//StudentID: 101488574

import { TestBed } from '@angular/core/testing';
import { AppModule } from './app-module';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should expose the application title signal', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance as App & { pageTitle: () => string };

    expect(app.pageTitle()).toBe('COMP 3133 Lab Test 2A');
  });
});
