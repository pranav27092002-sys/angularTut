import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToCallAPIComponent } from './to-call-api.component';

describe('ToCallAPIComponent', () => {
  let component: ToCallAPIComponent;
  let fixture: ComponentFixture<ToCallAPIComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToCallAPIComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToCallAPIComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
