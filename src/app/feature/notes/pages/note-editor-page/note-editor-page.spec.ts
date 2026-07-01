import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

import { signal } from '@angular/core';
import { NotesFacade } from '../../services/notes.facade';
import { NoteEditorPage } from './note-editor-page';

describe('NoteEditorPage', () => {
  let component: NoteEditorPage;
  let fixture: ComponentFixture<NoteEditorPage>;
  const notesFacadeStub = {
    selectedNote: signal(null),
    loading: signal(false),
    clearSelectedNote: () => undefined,
    loadNote: () => undefined,
    updateNote: () => of({}),
  };
  const routerStub = {
    navigate: () => Promise.resolve(true),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteEditorPage],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'note-1',
              },
            },
          },
        },
        {
          provide: Router,
          useValue: routerStub,
        },
        {
          provide: NotesFacade,
          useValue: notesFacadeStub,
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoteEditorPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
