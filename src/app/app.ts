import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MembershipFormComponent } from './membership-form/membership-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MembershipFormComponent],
  templateUrl: './app.html', 
  styleUrls: ['./app.css']    
})
export class AppComponent {
  title = 'angular-material-challenge';
}