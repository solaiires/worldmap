import { Component, OnInit, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorldBank, Country } from '../world-bank';

@Component({
  selector: 'app-country-info',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (countries; as countryList) {
      <ul>
        @for (country of countryList; track country.id) {
          <li>
            <h3>{{ country.name }}</h3>
            <p><strong>Capital:</strong> {{ country.capitalCity || 'N/A' }}</p>
            <p><strong>Region:</strong> {{ country.region.value }}</p>
            <p><strong>Income:</strong> {{ country.incomeLevel.value }}</p>
            <p><strong>Latitude:</strong> {{ country.latitude }}</p>
            <p><strong>Longitude:</strong> {{ country.longitude }}</p>
          </li>
        }
      </ul>
    } @else {
      <p>Loading...</p>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryInfo implements OnInit {
  private readonly worldBank = inject(WorldBank);
  countries: Country[] | null = null;

  ngOnInit() {
    console.log('CountryInfo component initialized');
    this.worldBank.getAllCountries().subscribe({
      next: ([_, data]) => {
        this.countries = data;
        console.log('Fetched countries:', data);
      },
      error: (err) => console.error('Error loading countries:', err),
    });
  }
}
