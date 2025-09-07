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
  private cdr = inject(ChangeDetectorRef);

  private selectedCountryId: string | null = null;
  selectedCountry: Country | null = null;

  onSvgLoad() {
    const svgDoc = this.mapSvg.nativeElement.contentDocument;
    if (!svgDoc) return;

    console.log('SVG loaded');

    svgDoc.querySelectorAll('path').forEach(path => {
      path.style.cursor = 'pointer';

      // hover
      path.addEventListener('mouseover', () => {
        path.setAttribute('opacity', '0.8');
      });
      path.addEventListener('mouseout', () => {
        path.setAttribute('opacity', '1');
      });
      path.addEventListener('click', () => this.onCountryClick(path.id));
    });
  }

  onCountryClick(countryCode: string) {
    console.log('Clicked country:', countryCode);

    const svgDoc = this.mapSvg.nativeElement.contentDocument;

    // reset previous highlight
    if (this.selectedCountryId) {
      svgDoc?.getElementById(this.selectedCountryId)?.setAttribute('fill', '');
    }

    // highlight the new country
    svgDoc?.getElementById(countryCode)?.setAttribute('fill', '#ff0080ff');
    this.selectedCountryId = countryCode;

    // fetch details from api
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
