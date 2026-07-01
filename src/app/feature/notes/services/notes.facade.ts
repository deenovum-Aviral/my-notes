import { Injectable, computed, inject, signal } from '@angular/core';

import { Observable, finalize, tap } from 'rxjs';

import { CreateNoteRequest } from '../models/create-note-request.model';
import { UpdateNoteRequest } from '../models/update-note-request.model';
import { NotesService } from './notes.service';
import { Note } from '../models/notes.model';

@Injectable({
  providedIn: 'root',
})
export class NotesFacade {
  private readonly notesService = inject(NotesService);

  /**
   * Internal application state.
   */
  private readonly notesSignal = signal<Note[]>([]);
  private readonly selectedNoteSignal = signal<Note | null>(null);
  private readonly loadingSignal = signal(false);

  /**
   * Read-only state exposed to the UI.
   */
  readonly notes = computed(() => this.notesSignal());

  readonly selectedNote = computed(() => this.selectedNoteSignal());

  readonly loading = computed(() => this.loadingSignal());

  /**
   * Load all notes.
   */
  loadNotes(): void {
    this.loadingSignal.set(true);

    this.notesService
      .getNotes()
      .pipe(finalize(() => this.loadingSignal.set(false)))
      .subscribe({
        next: (notes) => {
          this.notesSignal.set(notes);
        },
        error: (error) => {
          console.error('Failed to load notes.', error);
        },
      });
  }

  /**
   * Load a single note.
   */
  loadNote(id: string): void {
    this.loadingSignal.set(true);

    this.notesService
      .getNote(id)
      .pipe(finalize(() => this.loadingSignal.set(false)))
      .subscribe({
        next: (note) => {
          this.selectedNoteSignal.set(note);
        },
        error: (error) => {
          console.error('Failed to load note.', error);
        },
      });
  }

  /**
   * Create a new note.
   */
  createNote(request: CreateNoteRequest): Observable<Note> {
    this.loadingSignal.set(true);

    return this.notesService
      .createNote(request)
      .pipe(
        tap((createdNote) => {
          this.notesSignal.update((notes) => [
            createdNote,
            ...notes,
          ]);
        }),
        finalize(() => this.loadingSignal.set(false))
      );
  }

  /**
   * Update an existing note.
   */
  updateNote(
    id: string,
    request: UpdateNoteRequest
  ): Observable<Note> {
    this.loadingSignal.set(true);

    return this.notesService
      .updateNote(id, request)
      .pipe(
        tap((updatedNote) => {
          this.notesSignal.update((notes) =>
            notes.map((note) =>
              note.id === updatedNote.id ? updatedNote : note
            )
          );

          this.selectedNoteSignal.set(updatedNote);
        }),
        finalize(() => this.loadingSignal.set(false))
      );
  }

  /**
   * Delete a note.
   */
  deleteNote(id: string): Observable<void> {
    this.loadingSignal.set(true);

    return this.notesService
      .deleteNote(id)
      .pipe(
        tap(() => {
          this.notesSignal.update((notes) =>
            notes.filter((note) => note.id !== id)
          );
        }),
        finalize(() => this.loadingSignal.set(false))
      );
  }

  /**
   * Clears the selected note.
   */
  clearSelectedNote(): void {
    this.selectedNoteSignal.set(null);
  }
}
