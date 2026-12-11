import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { WebContentControllerApi } from '../api/web-content-controller.api';
import { WebContentControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-web-content',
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
      <label for="shortContext" class="form-label">Contents</label>
      <input id="shortContext" type="text" formControlName="shortContext" class="form form-control" />
      <label for="webLanguage" class="form-label">Contents</label>
      <select id="webLanguage" formControlName="webLanguage">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to webLanguage not reproduced: class -->
      <label for="orderNo" class="form form-label">Order No</label>
      <input id="orderNo" type="text" formControlName="orderNo" class="form form-control" />
      <!-- TODO(p:commandButton class=form ui-button-warning my-2 event=action) bound to webContentController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class WebContentComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<WebLanguage>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    shortContext: [''],
    webLanguage: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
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
    // TODO(call): record_control_not_proven: webContentController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
