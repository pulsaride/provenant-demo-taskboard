import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryControllerApi } from '../api/category-controller.api';

@Component({
  selector: 'app-nationality',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="addNationality()" data-legacy-body>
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
      <input id="selectText" type="text" formControlName="selectText" />
      <button type="submit" [disabled]="submitting()">Add New </button>
      <!-- TODO(widget): ui:repeat bound to categoryController.nationalities not emitted: endpoint_not_available -->
      <!-- TODO(f:ajax event=blur listener=#&#123;categoryController.updateCategory(cat)&#125; process=txtName) bound to name: ajax_listener_unresolved -->
    </form>
  `,
})
export class NationalityComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
  });


  protected categoryController: { selectText: string | null } = { selectText: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly categoryControllerApi: CategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.categoryControllerApi.getSelectText().subscribe({
      next: (value) => { this.categoryController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } },
      error: (error: unknown) => { console.error('categoryController.selectText', error); },
    });
  }

  protected addNationality(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: categoryController.addNationality
    // business logic not yet extracted for addNationality — see eir::uir's module docs
    console.warn("addNationality: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
