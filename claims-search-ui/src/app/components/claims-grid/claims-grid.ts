import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-claims-grid',
  standalone: true,            // 👈 add this
  imports: [CommonModule],     // 👈 you can also add other components/pipes here
  templateUrl: './claims-grid.html',
  styleUrls: ['./claims-grid.scss'] // 👈 plural form
})
export class ClaimsGrid {}
