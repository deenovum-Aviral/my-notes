import { Routes } from '@angular/router';
import { NoteCreatePage } from './pages/note-create-page/note-create-page';
import { NoteEditorPage } from './pages/note-editor-page/note-editor-page';
import { NoteListPage } from './pages/note-list-page/note-list-page';

export const notesRoute: Routes = [
  {
    path: '',
    component: NoteListPage,
  },
  {
    path: 'new',
    component: NoteCreatePage,
  },
  {
    path: ':id/edit',
    component: NoteEditorPage,
  },
];
