import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { WebLanguageControllerApi } from '../api/web-language-controller.api';
import { WebLanguage } from '../api/models';

@Component({
  selector: 'app-web-language',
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
      <button type="submit" [disabled]="submitting()">Save </button>
      <label for="name" class="form-label">Name</label>
      <input id="name" type="text" formControlName="name" class="form form-control" />
      <label for="code" class="form-label">Code</label>
      <input id="code" type="text" formControlName="code" class="form form-control" />
      <label for="orderNo" class="form form-label">Order</label>
      <input id="orderNo" type="text" formControlName="orderNo" class="form form-control" />
      <!-- TODO(p:commandButton class=form ui-button-warning my-2 event=action) bound to webLanguageController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class WebLanguageComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    orderNo: [0],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly webLanguageControllerApi: WebLanguageControllerApi,
  ) {}

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/webcontent/web_language.xhtml)
    const body = { ...this.form.getRawValue() } as unknown as WebLanguage;
    this.webLanguageControllerApi.saveSelected(body).subscribe({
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
