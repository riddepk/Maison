import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ToastEmergency } from './shared/components/toast-emergency/toast-emergency';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterModule, ToastEmergency],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  open = true;

  links: Links = [
        // { path: '/about', title: 'A propos' },
    { path: '/home', title: 'Accueil' },
    { path: '/login', title: 'Se Connecter' },
    { path: '/maisons', title: 'Maisons' },
    { path: '/pokedex', title: 'Pokedex' },
    { path: '/graphic', title: 'Graphics' },
  ];

  clickHandler() {
    this.open = !this.open;
  }
}
