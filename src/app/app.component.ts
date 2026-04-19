import { Component, HostListener, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { HeroComponent } from './features/hero/hero.component';
import { BrandsComponent } from './features/brands/brands.component';
import { FeaturesGridComponent } from './features/features-grid/features-grid.component';
import { ExperienceComponent } from './features/experience/experience.component';
import { StatsComponent } from './features/stats/stats.component';
import { RoadmapComponent } from './features/roadmap/roadmap.component';
import { PricingComponent } from './features/pricing/pricing.component';
import { TestimonialsComponent } from './features/testimonials/testimonials.component';
import { FaqComponent } from './features/faq/faq.component';
import { CtaComponent } from './features/cta/cta.component';
import { FooterComponent } from './features/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    BrandsComponent,
    FeaturesGridComponent,
    ExperienceComponent,
    StatsComponent,
    RoadmapComponent,
    PricingComponent,
    TestimonialsComponent,
    FaqComponent,
    CtaComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  isAtBottom = false;

  ngOnInit(): void {
    if (!this.isBrowser) return;
    this.updateScrollState();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!this.isBrowser) return;
    this.updateScrollState();
  }

  togglePageEdge(): void {
    if (!this.isBrowser) return;

    if (this.isAtBottom) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      return;
    }

    document.getElementById('final')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  private updateScrollState(): void {
    if (!this.isBrowser) return;

    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop || 0;
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);

    this.isAtBottom = maxScroll - scrollTop <= 120;
  }
}
