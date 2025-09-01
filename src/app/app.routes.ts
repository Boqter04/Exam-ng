import { Routes } from '@angular/router';
 import { Home } from './home/home';

export const routes: Routes = [
    {path: '',redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home},
    //{path: 'about', loadComponent: () => import('./about/about').then(m => m.About)},
    {path: 'student-annoucement', loadComponent: () => import('./student-annoucement/student-annoucement').then(m => m.StudentAnnoucement)},
    {path: 'about', loadComponent: () => import('./about/about').then(m => m.About)},
];
