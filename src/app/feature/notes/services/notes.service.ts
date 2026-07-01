import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { CreateNoteRequest } from '../models/create-note-request.model';
import { UpdateNoteRequest } from '../models/update-note-request.model';
import { Note } from '../models/notes.model';
import { environment } from '../../../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  private readonly http = inject(HttpClient);

  /**
   * Base endpoint for all note operations.
   */
  private readonly apiUrl = `${environment.apiUrl}/notes`;

  /**
   * Retrieve all notes.
   */
  getNotes(): Observable<Note[]> {
    return this.http.get<Note[]>(this.apiUrl);
  }

  /**
   * Retrieve a single note.
   */
  getNote(id: string): Observable<Note> {
    return this.http.get<Note>(`${this.apiUrl}/${id}`);
  }

  /**
   * Create a new note.
   */
  createNote(request: CreateNoteRequest): Observable<Note> {
    return this.http.post<Note>(this.apiUrl, request);
  }

  /**
   * Update an existing note.
   */
  updateNote(
    id: string,
    request: UpdateNoteRequest
  ): Observable<Note> {
    return this.http.put<Note>(`${this.apiUrl}/${id}`, request);
  }

  /**
   * Delete a note.
   */
  deleteNote(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}