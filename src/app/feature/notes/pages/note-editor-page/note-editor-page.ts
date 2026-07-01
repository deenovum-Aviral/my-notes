import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NoteEditor } from '../../components/note-editor/note-editor';
import { UpdateNoteRequest } from '../../models/update-note-request.model';
import { NotesFacade } from '../../services/notes.facade';

@Component({
  selector: 'app-note-editor-page',
  imports: [NoteEditor],
  templateUrl: './note-editor-page.html',
  styleUrl: './note-editor-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteEditorPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly notesFacade = inject(NotesFacade);

  protected readonly selectedNote = this.notesFacade.selectedNote;
  protected readonly loading = this.notesFacade.loading;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.router.navigate(['/notes']);
      return;
    }

    this.notesFacade.clearSelectedNote();
    this.notesFacade.loadNote(id);
  }

  onSave(request: UpdateNoteRequest): void {
    const note = this.selectedNote();

    if (!note) {
      return;
    }

    this.notesFacade.updateNote(note.id, request).subscribe({
      next: () => {
        this.router.navigate(['/notes']);
      },
      error: (error) => {
        console.error('Failed to update note.', error);
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/notes']);
  }
}
