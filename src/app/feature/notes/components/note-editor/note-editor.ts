import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  output,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateNoteRequest } from '../../models/create-note-request.model';
import { Note } from '../../models/notes.model';

@Component({
  selector: 'app-note-editor',
  imports: [ReactiveFormsModule],
  templateUrl: './note-editor.html',
  styleUrl: './note-editor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteEditor {
  readonly note = input<Note | null>(null);
  readonly saving = input(false);
  readonly submitLabel = input('Save note');

  readonly save = output<CreateNoteRequest>();
  readonly cancel = output<void>();

  protected readonly form;

  constructor(private readonly formBuilder: NonNullableFormBuilder) {
    this.form = this.formBuilder.group({
      title: ['', [Validators.required, Validators.maxLength(120)]],
      content: ['', [Validators.required, Validators.maxLength(5000)]],
    });

    effect(() => {
      const note = this.note();

      this.form.reset({
        title: note?.title ?? '',
        content: note?.content ?? '',
      });
    });
  }

  protected get titleControl() {
    return this.form.controls.title;
  }

  protected get contentControl() {
    return this.form.controls.content;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.save.emit(this.form.getRawValue());
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
