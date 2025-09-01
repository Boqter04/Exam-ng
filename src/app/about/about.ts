import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  appName: string = "Student Dashboard";
  description: string = "This platform allows students to view announcements, add new posts, and stay up-to-date with school activities. Our goal is to provide a simple and interactive experience.";
}
