import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OffresRecentesComponent } from './offres-recentes.component';

describe('OffresRecentesComponent', () => {
  let component: OffresRecentesComponent;
  let fixture: ComponentFixture<OffresRecentesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffresRecentesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OffresRecentesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
