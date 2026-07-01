import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Router } from '@angular/router';
import { of } from 'rxjs';

import { NotesFacade } from '../../services/notes.facade';
import { NoteListPage } from './note-list-page';

describe('NoteListPage', () => {
  let component: NoteListPage;
  let fixture: ComponentFixture<NoteListPage>;
  const notesFacadeStub = {
    notes: signal([]),
    loading: signal(false),
    loadNotes: () => undefined,
    deleteNote: () => of(undefined),
  };
  const routerStub = {
    navigate: () => Promise.resolve(true),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteListPage],
      providers: [
        {
          provide: NotesFacade,
          useValue: notesFacadeStub,
        },
        {
          provide: Router,
          useValue: routerStub,
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoteListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
