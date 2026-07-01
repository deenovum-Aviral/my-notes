import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Note } from '../../models/notes.model';
import { NoteList } from './note-list';

describe('NoteList', () => {
  let component: NoteList;
  let fixture: ComponentFixture<NoteList>;
  const notes: Note[] = [
    {
      id: 'note-1',
      title: 'Test note',
      content: 'Test content',
      tags: [],
      isFavorite: false,
      createdAt: new Date('2026-01-01'),
      updatedAt: new Date('2026-01-01'),
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoteList);
    fixture.componentRef.setInput('notes', notes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
