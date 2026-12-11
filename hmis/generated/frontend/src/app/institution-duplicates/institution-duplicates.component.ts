import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InstitutionControllerApi } from '../api/institution-controller.api';

@Component({
  selector: 'app-institution-duplicates',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="detectDuplicateInstitutions()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Refresh</button>
      <!-- TODO(widget): p:dataTable bound to institutionController.duplicateGroups not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action update=dupTable) bound to institutionController.retireDuplicateGroup: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InstitutionDuplicatesComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly institutionControllerApi: InstitutionControllerApi,
  ) {}

  protected detectDuplicateInstitutions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.institutionControllerApi.detectDuplicateInstitutions().subscribe({
      next: () => {
        this.reload_dupTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('detectDuplicateInstitutions', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_dupTable(): void {
  }
}
