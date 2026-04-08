//Name: Gustavo Miranda
//StudentID: 101488574

import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-missionfilter',
  standalone: false,
  templateUrl: './missionfilter.html',
  styleUrl: './missionfilter.css',
})
export class Missionfilter implements OnChanges {
  @Input() yearOptions: string[] = [];
  @Input() activeYear = 'all';
  @Output() yearSelected = new EventEmitter<string>();

  protected readonly missionYearForm = new FormGroup({
    launchYearChoice: new FormControl('all', { nonNullable: true }),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['activeYear']) {
      this.missionYearForm.patchValue(
        { launchYearChoice: this.activeYear },
        { emitEvent: false },
      );
    }
  }

  protected applyLaunchYear(): void {
    this.yearSelected.emit(this.missionYearForm.controls.launchYearChoice.value);
  }

  protected clearLaunchYear(): void {
    this.missionYearForm.patchValue(
      { launchYearChoice: 'all' },
      { emitEvent: false },
    );
    this.yearSelected.emit('all');
  }
}
