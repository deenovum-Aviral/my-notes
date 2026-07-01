import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NoteEditor } from '../../components/note-editor/note-editor';
import { CreateNoteRequest } from '../../models/create-note-request.model';
import { NotesFacade } from '../../services/notes.facade';

@Component({
  selector: 'app-note-create-page',
  imports: [NoteEditor],
  templateUrl: './note-create-page.html',
  styleUrl: './note-create-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteCreatePage {
  private readonly notesFacade = inject(NotesFacade);
  private readonly router = inject(Router);

  protected readonly loading = this.notesFacade.loading;

  onSave(request: CreateNoteRequest): void {
    this.notesFacade.createNote(request).subscribe({
      next: () => {
        this.router.navigate(['/notes']);
      },
      error: (error) => {
        console.error('Failed to create note.', error);
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/notes']);
  }
}
