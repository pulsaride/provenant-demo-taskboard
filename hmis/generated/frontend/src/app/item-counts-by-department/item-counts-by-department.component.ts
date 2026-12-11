import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';
import { ItemControllerDepartmentItemCountsView } from '../api/models';

@Component({
  selector: 'app-item-counts-by-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processDepartmentItemCount()" data-legacy-body>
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
      <button type="submit" class="ui-button-success m-1" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to itemController.departmentItemCounts not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class ItemCountsByDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected itemController: { departmentItemCounts: ItemControllerDepartmentItemCountsView[] } = { departmentItemCounts: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemControllerApi.getDepartmentItemCounts().subscribe({
      next: (value) => { this.itemController.departmentItemCounts = value;  },
      error: (error: unknown) => { console.error('itemController.departmentItemCounts', error); },
    });
  }

  protected processDepartmentItemCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.processDepartmentItemCount().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('processDepartmentItemCount', error);
        this.submitting.set(false);
      },
    });
  }
}
