import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'app-note-empty',
  imports: [],
  templateUrl: './note-empty.html',
  styleUrl: './note-empty.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteEmpty {
  readonly create = output<void>();

  onCreate(): void {
    this.create.emit();
  }
}
