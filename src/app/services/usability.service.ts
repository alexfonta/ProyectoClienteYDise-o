import { Injectable, signal } from '@angular/core';

export interface UsabilitySettings {
  textSize: 'normal' | 'large' | 'small';
  textAlign: 'left' | 'center' | 'right' | 'justify';
  highContrast: boolean;
  hideImages: boolean;
  highlightLinks: boolean;
  showPageStructure: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UsabilityService {
  private settings = signal<UsabilitySettings>({
    textSize: 'normal',
    textAlign: 'left',
    highContrast: false,
    hideImages: false,
    highlightLinks: false,
    showPageStructure: false
  });

  settings$ = this.settings;

  constructor() {
    this.loadSettings();
  }

  private loadSettings() {
    const saved = localStorage.getItem('usability-settings');
    if (saved) {
      try {
        this.settings.set(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading usability settings', e);
      }
    }
  }

  private saveSettings() {
    localStorage.setItem('usability-settings', JSON.stringify(this.settings()));
  }

  updateTextSize(size: 'normal' | 'large' | 'small') {
    const current = this.settings();
    this.settings.set({ ...current, textSize: size });
    this.saveSettings();
    this.applyStyles();
  }

  updateTextAlign(align: 'left' | 'center' | 'right' | 'justify') {
    const current = this.settings();
    this.settings.set({ ...current, textAlign: align });
    this.saveSettings();
    this.applyStyles();
  }

  toggleHighContrast() {
    const current = this.settings();
    this.settings.set({ ...current, highContrast: !current.highContrast });
    this.saveSettings();
    this.applyStyles();
  }

  toggleHideImages() {
    const current = this.settings();
    this.settings.set({ ...current, hideImages: !current.hideImages });
    this.saveSettings();
    this.applyStyles();
  }

  toggleHighlightLinks() {
    const current = this.settings();
    this.settings.set({ ...current, highlightLinks: !current.highlightLinks });
    this.saveSettings();
    this.applyStyles();
  }

  toggleShowPageStructure() {
    const current = this.settings();
    this.settings.set({ ...current, showPageStructure: !current.showPageStructure });
    this.saveSettings();
    this.applyStyles();
    this.updatePageStructure(!current.showPageStructure);
  }

  private updatePageStructure(show: boolean) {
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    
    headings.forEach((heading, index) => {
      if (show) {
        if (!heading.id) {
          heading.id = `heading-${index}`;
        }
        
        const indicator = document.createElement('span');
        indicator.className = 'structure-indicator';
        indicator.setAttribute('data-heading-level', heading.tagName);
        
        if (!heading.querySelector('.structure-indicator')) {
          heading.insertBefore(indicator, heading.firstChild);
        }
      } else {
        const indicators = heading.querySelectorAll('.structure-indicator');
        indicators.forEach(ind => ind.remove());
      }
    });
  }

  private applyStyles() {
    const settings = this.settings();
    const html = document.documentElement;

    const sizeMap = { normal: '16px', large: '18px', small: '14px' };
    html.style.fontSize = sizeMap[settings.textSize];

    const bodyElements = document.querySelectorAll('p, div, span, li, td');
    bodyElements.forEach(el => {
      (el as HTMLElement).style.textAlign = settings.textAlign;
    });

    if (settings.highContrast) {
      html.style.background = '#000';
      html.style.color = '#fff';
      document.body.style.background = '#000';
      document.body.style.color = '#fff';
      document.body.style.filter = 'contrast(1.2)';
      
      const allElements = document.querySelectorAll('body *');
      allElements.forEach(el => {
        const style = window.getComputedStyle(el);
        if (style.color === 'rgb(0, 0, 0)' || style.color === '#000000') {
          (el as HTMLElement).style.color = '#fff';
        }
      });
    } else {
      html.style.background = '';
      html.style.color = '';
      document.body.style.background = '';
      document.body.style.color = '';
      document.body.style.filter = '';
    }

    const images = document.querySelectorAll('img');
    images.forEach(img => {
      (img as HTMLElement).style.display = settings.hideImages ? 'none' : '';
    });

    const links = document.querySelectorAll('a');
    links.forEach(link => {
      if (settings.highlightLinks) {
        (link as HTMLElement).style.border = '2px solid #ff0000';
        (link as HTMLElement).style.backgroundColor = '#ffff00';
        (link as HTMLElement).style.padding = '2px 4px';
        (link as HTMLElement).style.color = '#000';
      } else {
        (link as HTMLElement).style.border = '';
        (link as HTMLElement).style.backgroundColor = '';
        (link as HTMLElement).style.padding = '';
      }
    });
  }

  getSettings() {
    return this.settings();
  }
}

