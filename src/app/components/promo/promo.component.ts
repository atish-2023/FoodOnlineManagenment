// src/app/components/promo/promo.component.ts
import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-promo',
  templateUrl: './promo.component.html',
  styleUrls: ['./promo.component.css']
})
export class PromoComponent implements AfterViewInit, OnDestroy {
  @ViewChild('promoVideo') promoVideo!: ElementRef<HTMLVideoElement>;

  constructor() {
    console.log('Promo loaded');
  }

  ngAfterViewInit(): void {
    const video = this.promoVideo?.nativeElement;
    if (!video) return;

    // Log useful events to diagnose issues
    video.addEventListener('error', () => {
      const err = video.error;
      console.warn('Video error:', err?.code, err);
    });
    video.addEventListener('stalled', () => console.warn('Video stalled - network is not responding'));
    video.addEventListener('waiting', () => console.warn('Video waiting for data'));

    const savedTime = localStorage.getItem('promoVideoTime');
    if (savedTime) {
      // Wait for metadata so duration/currentTime are valid
      const onMeta = () => {
        try {
          video.currentTime = parseFloat(savedTime);
        } catch {}
        video.removeEventListener('loadedmetadata', onMeta);
      };
      video.addEventListener('loadedmetadata', onMeta);
    }

    video.addEventListener('timeupdate', () => {
      localStorage.setItem('promoVideoTime', video.currentTime.toString());
    });

    // Try to start playback (muted autoplay should succeed)
    video.play().catch(() => {
      // Attach one-time user-gesture retry
      const once = () => {
        video.play().finally(() => document.removeEventListener('click', once));
      };
      document.addEventListener('click', once);
    });
  }

  ngOnDestroy(): void {
    const video = this.promoVideo?.nativeElement;
    if (!video) return;
    localStorage.setItem('promoVideoTime', video.currentTime.toString());
  }
}
