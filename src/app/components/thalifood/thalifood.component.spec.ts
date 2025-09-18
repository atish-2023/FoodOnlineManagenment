import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThalifoodComponent } from './thalifood.component';

describe('ThalifoodComponent', () => {
  let component: ThalifoodComponent;
  let fixture: ComponentFixture<ThalifoodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThalifoodComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThalifoodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
