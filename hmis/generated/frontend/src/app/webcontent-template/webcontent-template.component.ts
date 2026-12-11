import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { WebTemplateControllerApi } from '../api/web-template-controller.api';
import { WebTemplate } from '../api/models';

@Component({
  selector: 'app-webcontent-template',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveCurrent()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Save </button>
      <label for="name" class="form-label">Name</label>
      <input id="name" type="text" formControlName="name" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="w-100" rows="10"></textarea>
    </form>
  `,
})
export class WebcontentTemplateComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    description: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly webTemplateControllerApi: WebTemplateControllerApi,
  ) {}

  protected saveCurrent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { ...this.form.getRawValue() } as unknown as WebTemplate;
    this.webTemplateControllerApi.saveCurrent(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveCurrent', error);
        this.submitting.set(false);
      },
    });
  }
}
