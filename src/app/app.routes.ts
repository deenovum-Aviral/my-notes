import { Routes } from '@angular/router';
import { AppLayout } from './layouts/app-layout/app-layout';

export const routes: Routes = [
  {
    path: 'notes',
    loadChildren: () => import('./feature/notes/notes.routes').then((r) => r.notesRoute),
  },
];
