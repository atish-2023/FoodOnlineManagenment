import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagedishesComponent } from './managedishes.component';

describe('ManagedishesComponent', () => {
  let component: ManagedishesComponent;
  let fixture: ComponentFixture<ManagedishesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagedishesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagedishesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
