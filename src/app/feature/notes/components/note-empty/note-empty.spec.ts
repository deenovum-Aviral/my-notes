import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteEmpty } from './note-empty';

describe('NoteEmpty', () => {
  let component: NoteEmpty;
  let fixture: ComponentFixture<NoteEmpty>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteEmpty]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoteEmpty);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
