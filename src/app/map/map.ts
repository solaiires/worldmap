import { Component } from '@angular/core';
import { CountryInfo } from '../country-info/country-info';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CountryInfo],
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class Map {

}
