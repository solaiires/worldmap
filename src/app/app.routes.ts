import { Routes } from '@angular/router';
import { HomeHome } from './home-home/home-home';
import { Map } from './map/map';
import { CountryInfo } from './country-info/country-info';

// ^ above is how we take the new component we made and make sure it can be connected. ie. i made a home page component called homehome. so i import the typescript file the component made. so i can use it below. i create a path, name it whatever, and then refer to the page using Component. 

export const routes: Routes = [
    { path: 'home', component: HomeHome },
      { path: '', redirectTo: '/map', pathMatch: 'full' },
      { path: 'map', component: Map,
        children: [
          { path: 'countries', component: CountryInfo }
        ]
      }
];
