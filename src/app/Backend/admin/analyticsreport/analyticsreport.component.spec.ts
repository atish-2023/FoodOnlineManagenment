import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyticsreportComponent } from './analyticsreport.component';

describe('AnalyticsreportComponent', () => {
  let component: AnalyticsreportComponent;
  let fixture: ComponentFixture<AnalyticsreportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyticsreportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalyticsreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
