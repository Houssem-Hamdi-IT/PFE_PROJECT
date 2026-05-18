import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IngoJurediqueComponent } from './ingo-juredique.component';

describe('IngoJurediqueComponent', () => {
  let component: IngoJurediqueComponent;
  let fixture: ComponentFixture<IngoJurediqueComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [IngoJurediqueComponent]
    });
    fixture = TestBed.createComponent(IngoJurediqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
