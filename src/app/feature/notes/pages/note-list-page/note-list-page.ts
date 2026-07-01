import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Note } from '../../models/notes.model';
import { Router } from '@angular/router';
import { NotesFacade } from '../../services/notes.facade';
import { NoteEmpty } from '../../components/note-empty/note-empty';
import { NoteList } from '../../components/note-list/note-list';

@Component({
  selector: 'app-note-list-page',
  imports: [NoteEmpty, NoteList],
  templateUrl: './note-list-page.html',
  styleUrl: './note-list-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteListPage implements OnInit {
  private readonly router = inject(Router);
  private readonly noteFacade = inject(NotesFacade);

  protected readonly notes = this.noteFacade.notes;
  protected readonly loading = this.noteFacade.loading;

  ngOnInit(): void {
    this.noteFacade.loadNotes();
  }

  onCreate(): void {
    this.router.navigate(['/notes', 'new']);
  }

  onEdit(note: Note): void {
    this.router.navigate(['/notes', note.id, 'edit']);
  }

  onDelete(note: Note): void {
    this.noteFacade.deleteNote(note.id).subscribe({
      error: (error) => {
        console.error('Failed to delete note.', error);
      },
    });
  }
}
