import { Component } from '@angular/core';
import { CountryInfo } from '../country-info/country-info';

@Component({
  selector: 'app-map',
  imports: [CountryInfo],
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class Map {

}
