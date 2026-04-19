import {
  AfterViewInit,
  Directive,
  ElementRef,
  Renderer2,
  inject
} from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements AfterViewInit {
  private el = inject(ElementRef<HTMLElement>);
  private renderer = inject(Renderer2);

  ngAfterViewInit(): void {
    this.renderer.addClass(this.el.nativeElement, 'reveal-init');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.renderer.addClass(this.el.nativeElement, 'reveal-active');
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(this.el.nativeElement);
  }
}
