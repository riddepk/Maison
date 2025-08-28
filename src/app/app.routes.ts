import { Routes } from '@angular/router';
import { Pokedex } from './components/pokedex/pokedex';
import { PokemonDetails } from './components/pokemon-details/pokemon-details';
import { Home }    from './components/home/home';
import { Login }   from './components/login/login';
import { Maisons } from './components/maisons/maisons';
import { Graphic } from './components/graphic/graphic';

export const routes: Routes = [
  // si on ne met rien, le router redirige vers home
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'home', component: Home },
  { path: 'maisons', component: Maisons },
  { path: 'pokedex', component: Pokedex },
  { path: 'pokemon/:id', component: PokemonDetails },
  { path: 'graphic', component: Graphic },
];
