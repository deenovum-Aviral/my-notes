import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Note } from '../../models/notes.model';

@Component({
  selector: 'app-note-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './note-card.html',
  styleUrl: './note-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteCard {
  /**
   * Note to display.
   */
  readonly note = input.required<Note>();

  /**
   * Emitted when the user wants to edit the note.
   */
  readonly edit = output<Note>();

  /**
   * Emitted when the user wants to delete the note.
   */
  readonly delete = output<Note>();

  readonly showEditButton = input(true);

  readonly showDeleteButton = input(true);

  readonly showMetadata = input(true);

  readonly contentPreviewLines = input(4);

  protected readonly previewStyle = computed(() => ({
    '--preview-lines': this.contentPreviewLines().toString(),
  }));

  /**
   * Notify the parent that the note should be edited.
   */
  onEdit(): void {
    this.edit.emit(this.note());
  }

  /**
   * Notify the parent that the note should be deleted.
   */
  onDelete(): void {
    this.delete.emit(this.note());
  }
}
