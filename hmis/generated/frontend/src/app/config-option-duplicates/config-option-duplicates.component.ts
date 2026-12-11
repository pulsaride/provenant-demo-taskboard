import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConfigOptionControllerApi } from '../api/config-option-controller.api';

@Component({
  selector: 'app-config-option-duplicates',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="detectDuplicateOptions()" data-legacy-body>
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
      <!-- TODO(widget): p:dataTable bound to configOptionController.duplicateGroups not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action update=dupTable) bound to configOptionController.retireDuplicateGroup: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ConfigOptionDuplicatesComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly configOptionControllerApi: ConfigOptionControllerApi,
  ) {}

  protected detectDuplicateOptions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.configOptionControllerApi.detectDuplicateOptions().subscribe({
      next: () => {
        this.reload_dupTable();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('detectDuplicateOptions', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_dupTable(): void {
  }
}
