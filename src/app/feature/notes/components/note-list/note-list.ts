import { Component, input, output } from '@angular/core';
import { Note } from '../../models/notes.model';
import { NoteCard } from '../note-card/note-card';

@Component({
  selector: 'app-note-list',
  imports: [NoteCard],
  templateUrl: './note-list.html',
  styleUrl: './note-list.scss',
})
export class NoteList {
  /**
   * Collection of notes to render.
   */
  readonly notes = input.required<ReadonlyArray<Note>>();

  /**
   * Emitted when a note should be edited.
   */
  readonly edit = output<Note>();

  /**
   * Emitted when a note should be deleted.
   */
  readonly delete = output<Note>();

  /**
   * Forward the edit event to the parent component.
   */
  onEdit(note: Note): void {
    this.edit.emit(note);
  }

  /**
   * Forward the delete event to the parent component.
   */
  onDelete(note: Note): void {
    this.delete.emit(note);
  }

  /**
   * Track items by their unique identifier to minimize DOM updates.
   */
  trackByNoteId(_index: number, note: Note): string {
    return note.id;
  }
}
