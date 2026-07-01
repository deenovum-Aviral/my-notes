import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Note } from '../../models/notes.model';
import { NoteCard } from './note-card';

describe('NoteCard', () => {
  let component: NoteCard;
  let fixture: ComponentFixture<NoteCard>;
  const note: Note = {
    id: 'note-1',
    title: 'Test note',
    content: 'Test content',
    tags: [],
    isFavorite: false,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-01-01'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoteCard);
    fixture.componentRef.setInput('note', note);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
