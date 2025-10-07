import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClaimsSearchComponent } from './claims-search';

describe('ClaimsSearchComponent', () => {
  let component: ClaimsSearchComponent;
  let fixture: ComponentFixture<ClaimsSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaimsSearchComponent] // ✅ since it's standalone
    }).compileComponents();

    fixture = TestBed.createComponent(ClaimsSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
