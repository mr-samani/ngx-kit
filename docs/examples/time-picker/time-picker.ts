import { CommonModule } from '@angular/common';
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
import {
  NgxFormField,
  NgxInput,
  NgxPrefix,
  NgxSuffix,
  NgxHint,
  NgxError,
} from 'ngx-kit/form-field';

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
    NgxFormField,
    NgxInput,
    NgxSuffix,
    NgxPrefix,
    NgxHint,
    NgxError,
  ],
})
export class TimePickerComponent {
  protected readonly sourceFiles: ExampleSourceFile[] = [
    { label: 'TS', path: 'examples/time-picker/time-picker.ts', language: 'typescript' },
    { label: 'HTML', path: 'examples/time-picker/time-picker.html', language: 'html' },
  ];

  readonly minTime = '09:00';
  readonly maxTime = '17:00';

  readonly form = new FormGroup({
    time: new FormControl<string | null>('09:30', Validators.required),
  });

  inlineTime = '14:30';
}
