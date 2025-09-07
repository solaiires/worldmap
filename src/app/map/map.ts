import { Component, ViewChild, ElementRef, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorldBank, Country } from '../world-bank';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map.html',
  styleUrls: ['./map.css']
})
export class Map {
  @ViewChild('mapSvg', { static: false }) mapSvg!: ElementRef<HTMLObjectElement>;
  private worldBank = inject(WorldBank);
  private cdr = inject(ChangeDetectorRef);   // ⬅️ add this

  private selectedCountryId: string | null = null;
  selectedCountry: Country | null = null;

  onSvgLoad() {
    const svgDoc = this.mapSvg.nativeElement.contentDocument;
    if (!svgDoc) return;

    svgDoc.querySelectorAll('path').forEach(path => {
      path.addEventListener('click', () => this.onCountryClick(path.id));
    });
  }

  onCountryClick(countryCode: string) {
    console.log('Clicked country:', countryCode);

    const svgDoc = this.mapSvg.nativeElement.contentDocument;

    // reset highlight, because this was keeping each country highlighted before
    if (this.selectedCountryId) {
      svgDoc?.getElementById(this.selectedCountryId)?.setAttribute('fill', '');
    }

    // highlight new country
    svgDoc?.getElementById(countryCode)?.setAttribute('fill', 'orange');
    this.selectedCountryId = countryCode;

    // get new details
    this.worldBank.getCountryByCode(countryCode.toLowerCase()).subscribe({
      next: ([, data]) => {
        if (data && data.length > 0) {
          this.selectedCountry = data[0];
          console.log('Country details:', this.selectedCountry);
          this.cdr.detectChanges();
        }
      },
      error: (err) => console.error('Error fetching country:', err),
    });
  }
}
