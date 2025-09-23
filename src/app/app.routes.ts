import { Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter/counter-page';
import { HeroPageComponent } from './pages/hero/hero-page';
import { DragonballPageComponent } from './pages/dragonball/dragonball-page';
import { DragonballSuperPageComponent } from './pages/dragonball-super/dragonball-super-page.component';

export const routes: Routes = [
  {
    path: '',
    component: CounterPageComponent
  },
  {
    path: 'hero',
    component: HeroPageComponent,
    data: { title: 'Pagina de Heroes' }
  },
  {
    path: 'dragonball',
    component: DragonballPageComponent,
    data: { title: 'Pagina de Dragon Ball' }
  },
  {
    path: 'dragonball_super',
    component: DragonballSuperPageComponent,
    data: { title: 'Pagina de Dragon Ball Super' }
  },
  {
    path: '**',
    redirectTo: ''
  }
  /*
    redirectTo: Redirige la ruta a otra ruta.
    pathMatch: Especifica cómo se debe comparar la ruta ('full' o 'prefix').
    children: Define rutas hijas (subrutas).
    canActivate: Array de guardias que controlan si se puede activar la ruta.
    canDeactivate: Array de guardias para controlar si se puede salir de la ruta.
    canLoad: Guardias para cargar módulos de rutas perezosas (lazy loading).
    data: Permite pasar datos estáticos a la ruta.
    resolve: Define resolvers para cargar datos antes de activar la ruta.
    loadChildren: Para cargar módulos de rutas perezosas.
  */
];
