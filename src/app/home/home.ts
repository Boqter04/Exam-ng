import { Component } from '@angular/core';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { CheckboxModule } from 'primeng/checkbox';
import { CommonModule } from '@angular/common';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FloatLabelModule, InputTextModule, CheckboxModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
