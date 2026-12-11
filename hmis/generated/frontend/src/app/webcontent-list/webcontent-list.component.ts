import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { WebContentControllerApi } from '../api/web-content-controller.api';
import { WebContentControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-webcontent-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveSelected()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <label for="name" class="form-label">Name</label>
      <input id="name" type="text" formControlName="name" class="form form-control" />
      <label for="sinhala" class="form-label">Sinhala</label>
      <input id="sinhala" type="text" formControlName="sinhala" class="form form-control" />
      <label for="tamil" class="form form-label">Tamil</label>
      <input id="tamil" type="text" formControlName="tamil" class="form form-control" />
      <label for="english" class="form form-label">English</label>
      <input id="english" type="text" formControlName="english" class="form form-control" />
      <label for="orderNo" class="form form-label">Order No</label>
      <input id="orderNo" type="text" formControlName="orderNo" class="form form-control" />
      <button type="submit" [disabled]="submitting()">Save</button>
    </form>
  `,
})
export class WebcontentListComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    sinhala: [''],
    tamil: [''],
    english: [''],
    orderNo: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly webContentControllerApi: WebContentControllerApi,
  ) {}

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedEnglish: this.form.getRawValue().english, selectedName: this.form.getRawValue().name, selectedOrderNo: this.form.getRawValue().orderNo, selectedSinhala: this.form.getRawValue().sinhala, selectedTamil: this.form.getRawValue().tamil } as unknown as WebContentControllerSaveSelectedRequest;
    this.webContentControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
