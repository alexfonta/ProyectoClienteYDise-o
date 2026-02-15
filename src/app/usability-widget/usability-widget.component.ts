import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsabilityService } from '../services/usability.service';

@Component({
  selector: 'app-usability-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usability-widget.component.html',
  styleUrls: ['./usability-widget.component.css']
})
export class UsabilityWidgetComponent {
  isOpen = false;

  constructor(public usabilityService: UsabilityService) {}

  get settings$() {
    return this.usabilityService.settings$;
  }

  toggleWidget() {
    this.isOpen = !this.isOpen;
  }

  closeWidget() {
    this.isOpen = false;
  }

  increaseFontSize() {
    this.usabilityService.updateTextSize('large');
  }

  decreaseFontSize() {
    this.usabilityService.updateTextSize('small');
  }

  normalFontSize() {
    this.usabilityService.updateTextSize('normal');
  }

  alignLeft() {
    this.usabilityService.updateTextAlign('left');
  }

  alignCenter() {
    this.usabilityService.updateTextAlign('center');
  }

  alignRight() {
    this.usabilityService.updateTextAlign('right');
  }

  alignJustify() {
    this.usabilityService.updateTextAlign('justify');
  }

  toggleContrast() {
    this.usabilityService.toggleHighContrast();
  }

  toggleImages() {
    this.usabilityService.toggleHideImages();
  }

  toggleHighlightLinks() {
    this.usabilityService.toggleHighlightLinks();
  }

  togglePageStructure() {
    this.usabilityService.toggleShowPageStructure();
  }
}
