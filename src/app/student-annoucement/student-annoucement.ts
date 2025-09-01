 import { NgIf, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';

//import { InputTextareaModule } from 'primeng/inputtextarea';

export interface Announcement {
  title: string;
  content: string;
  createdAt: Date;
  isActive: boolean;
}


@Component({
  selector: 'app-student-annoucement',
  standalone: true, // ✅ standalone component
  imports: [FormsModule, NgIf, InputTextModule, FloatLabelModule, CheckboxModule, CommonModule, ButtonModule],
  templateUrl: './student-annoucement.html',
  styleUrls: ['./student-annoucement.css'],
})
 
//  export class StudentAnnoucement {
//   announcements: Announcement[] = [];  // 🔹 store announcements in memory
//   showForm: boolean = false; // 🔹 controls form visibility
   

//   constructor() {}
//   toggleForm() {
//     this.showForm = !this.showForm;
//   }

//   onSubmit(event: Event, form: NgForm) {
//     event.preventDefault();

//     if (form.valid) {
//       const announcement: Announcement = {
//         title: form.value.title,
//         content: form.value.content,
//         createdAt: new Date(form.value.createdAt),
//         isActive: form.value.isActive || false
//       };

//       console.log("Submitting announcement:", announcement);
//       this.saveAnnouncement(announcement);

//       // 🔹 add to local dashboard immediately
//       this.announcements.push(announcement);

//       form.resetForm();
//       this.showForm = false; // 🔹 hide form after submission
//     }
//   }
  

//   async saveAnnouncement(announcement: Announcement) {
//     const response = await fetch('http://172.104.190.114/api/StudentAnnoucements', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(announcement)
//     });

//     const data = await response.json();
//     console.log("Server response:", data);
//   }
// }
export class StudentAnnoucement {
  announcements: Announcement[] = [];  // 🔹 all announcements
  filteredAnnouncements: Announcement[] = []; // 🔹 filtered for display
  showForm: boolean = false; // 🔹 controls form visibility
  searchText: string = ''; // 🔹 search input value

  constructor() {}

  ngOnInit() {
    // initialize filteredAnnouncements
    this.filteredAnnouncements = this.announcements;
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

  onSubmit(event: Event, form: NgForm) {
    event.preventDefault();

    if (form.valid) {
      const announcement: Announcement = {
        title: form.value.title,
        content: form.value.content,
        createdAt: new Date(form.value.createdAt),
        isActive: form.value.isActive || false
      };

      console.log("Submitting announcement:", announcement);
      this.saveAnnouncement(announcement);

      // 🔹 add to dashboard
      this.announcements.push(announcement);
      this.filteredAnnouncements = this.announcements; // update filtered list

      form.resetForm();
      this.showForm = false; // hide form after submission
    }
  }

  searchAnnouncements() {
    const text = this.searchText.trim().toLowerCase();
    if (text) {
      this.filteredAnnouncements = this.announcements.filter(a =>
        a.title.toLowerCase().includes(text) ||
        a.content.toLowerCase().includes(text)
      );
    }
  }

  resetSearch() {
    this.searchText = '';
    this.filteredAnnouncements = this.announcements;
  }

  async saveAnnouncement(announcement: Announcement) {
    const response = await fetch('http://172.104.190.114/api/StudentAnnoucements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(announcement)
    });

    const data = await response.json();
    console.log("Server response:", data);
  }
}




