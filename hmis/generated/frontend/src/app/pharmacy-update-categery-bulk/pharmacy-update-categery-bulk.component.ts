import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacyUpdateBulkControllerApi } from '../api/pharmacy-update-bulk-controller.api';
import { PharmacyUpdateBulkControllerAmpsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-update-categery-bulk',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="fillPharmacyItems()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyUpdateBulkController.amps not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
      <!-- TODO(widget): p:autoComplete bound to updateCategory not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="updatePharmacyItemCategory()" [disabled]="submitting()">Update</button>
    </form>
  `,
})
export class PharmacyUpdateCategeryBulkComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyUpdateBulkController: { amps: PharmacyUpdateBulkControllerAmpsView[] } = { amps: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyUpdateBulkControllerApi: PharmacyUpdateBulkControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyUpdateBulkControllerApi.getAmps().subscribe({
      next: (value) => { this.pharmacyUpdateBulkController.amps = value;  },
      error: (error: unknown) => { console.error('pharmacyUpdateBulkController.amps', error); },
    });
  }

  protected fillPharmacyItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: pharmacyUpdateBulkController.fillPharmacyItems
    // business logic not yet extracted for fillPharmacyItems — see eir::uir's module docs
    console.warn("fillPharmacyItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updatePharmacyItemCategory(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: pharmacyUpdateBulkController.updatePharmacyItemCategory
    // business logic not yet extracted for updatePharmacyItemCategory — see eir::uir's module docs
    console.warn("updatePharmacyItemCategory: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
