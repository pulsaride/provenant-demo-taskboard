import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-pharmacy-admin-items',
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
      <button type="button" (click)="fillPharmaceuticalLights()" [disabled]="submitting()">Fill</button>
      <button type="button" (click)="deleteSelectedPharmaceuticalLight()" [disabled]="submitting()">Active Categories</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.allLights not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, selection) -->
    </form>
  `,
})
export class PharmacyAdminItemsComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}

  protected fillPharmaceuticalLights(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.fillPharmaceuticalLights().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillPharmaceuticalLights', error);
        this.submitting.set(false);
      },
    });
  }

  protected deleteSelectedPharmaceuticalLight(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyControllerApi.deleteSelectedPharmaceuticalLight().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('deleteSelectedPharmaceuticalLight', error);
        this.submitting.set(false);
      },
    });
  }
}
