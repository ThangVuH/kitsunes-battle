import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KitsuneNotFound } from './kitsune-not-found';

describe('KitsuneNotFound', () => {
  let component: KitsuneNotFound;
  let fixture: ComponentFixture<KitsuneNotFound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KitsuneNotFound],
    }).compileComponents();

    fixture = TestBed.createComponent(KitsuneNotFound);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
