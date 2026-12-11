import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { InvestigationItemControllerApi } from '../api/investigation-item-controller.api';

@Component({
  selector: 'app-setup',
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
      <button type="button" (click)="toAddManyIx()" [disabled]="submitting()">Add Many Investigations</button>
      <button type="button" class="linkButton" (click)="convertCssValuesToRiValues()" [disabled]="submitting()">Update to New Report Format</button>
      <button type="button" class="linkButton" (click)="changeIxInstitutionAccordingToDept()" [disabled]="submitting()">Change Ix Institution According To Dept</button>
      <button type="button" class="linkButton" (click)="changeIxReportedAsToMasterItem()" [disabled]="submitting()">Find Master Items</button>
      <button type="button" class="linkButton" (click)="catToIxCat()" [disabled]="submitting()">Ix Cats to Cats Categories</button>
      <button type="button" class="linkButton" (click)="reportItemsToWorksheetItems()" [disabled]="submitting()">Add Worksheet Items</button>
    </form>
  `,
})
export class SetupComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly investigationItemControllerApi: InvestigationItemControllerApi,
  ) {}
  // TODO(nav): outcome "/lab/copy" unresolved: target_view_not_captured (source: src/main/webapp/lab/setup.xhtml@1870)
  // TODO(nav): outcome "/lab/investigation_values_to_delete" unresolved: target_view_not_captured (source: src/main/webapp/lab/setup.xhtml@1996)

  protected toAddManyIx(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.toAddManyIx().subscribe({
      next: () => {
        void this.router.navigateByUrl('/add-many-ix');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toAddManyIx', error);
        this.submitting.set(false);
      },
    });
  }

  protected convertCssValuesToRiValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationItemControllerApi.convertCssValuesToRiValues().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('convertCssValuesToRiValues', error);
        this.submitting.set(false);
      },
    });
  }

  protected changeIxInstitutionAccordingToDept(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.changeIxInstitutionAccordingToDept().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('changeIxInstitutionAccordingToDept', error);
        this.submitting.set(false);
      },
    });
  }

  protected changeIxReportedAsToMasterItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.changeIxReportedAsToMasterItem().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('changeIxReportedAsToMasterItem', error);
        this.submitting.set(false);
      },
    });
  }

  protected catToIxCat(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.catToIxCat().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('catToIxCat', error);
        this.submitting.set(false);
      },
    });
  }

  protected reportItemsToWorksheetItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationControllerApi.reportItemsToWorksheetItems().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('reportItemsToWorksheetItems', error);
        this.submitting.set(false);
      },
    });
  }
}
