import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturesRow } from './features-row';

describe('FeaturesRow', () => {
  let component: FeaturesRow;
  let fixture: ComponentFixture<FeaturesRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturesRow],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturesRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
