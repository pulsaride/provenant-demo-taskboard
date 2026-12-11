import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';
import { DataAdministrationControllerConvertNameToCodeRequest } from '../api/models';

@Component({
  selector: 'app-name-to-code',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="convertNameToCode()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <button type="submit" [disabled]="submitting()">Convert</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100" />
    </form>
  `,
})
export class NameToCodeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
  });


  protected dataAdministrationController: { name: string | null; code: string | null } = { name: null, code: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dataAdministrationControllerApi.getName().subscribe({
      next: (value) => { this.dataAdministrationController.name = value; if (value != null) { this.form.patchValue({ name: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.name', error); },
    });
    this.dataAdministrationControllerApi.getCode().subscribe({
      next: (value) => { this.dataAdministrationController.code = value; if (value != null) { this.form.patchValue({ code: value }); } },
      error: (error: unknown) => { console.error('dataAdministrationController.code', error); },
    });
  }

  protected convertNameToCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { code: this.form.getRawValue().code, name: this.form.getRawValue().name } as unknown as DataAdministrationControllerConvertNameToCodeRequest;
    this.dataAdministrationControllerApi.convertNameToCode(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('convertNameToCode', error);
        this.submitting.set(false);
      },
    });
  }
}
