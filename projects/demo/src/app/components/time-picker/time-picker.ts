import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgxInputTimePicker, NgxInputTimePickerComponent } from 'ngx-kit/time-picker';
import {
  ExampleShowcaseComponent,
  ExampleSourceFile,
} from '../../shared/showcase/example-showcase.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-time-picker',
  templateUrl: './time-picker.html',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ExampleShowcaseComponent,
    NgxInputTimePicker,
    NgxInputTimePickerComponent,
  ],
})
export class TimePickerComponent {
  protected readonly sourceFiles: ExampleSourceFile[] = [
    { label: 'TS', path: 'examples/time-picker/time-picker.ts', language: 'typescript' },
    { label: 'HTML', path: 'examples/time-picker/time-picker.html', language: 'html' },
  ];

  minTime = '09:00';
  maxTime = '17:00';

  readonly form = new FormGroup({
    time: new FormControl<string | null>('12:30', Validators.required),
  });

  inlineTime = '14:30';
}
