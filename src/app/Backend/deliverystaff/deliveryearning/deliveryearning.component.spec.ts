import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryearningComponent } from './deliveryearning.component';

describe('DeliveryearningComponent', () => {
  let component: DeliveryearningComponent;
  let fixture: ComponentFixture<DeliveryearningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliveryearningComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeliveryearningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
