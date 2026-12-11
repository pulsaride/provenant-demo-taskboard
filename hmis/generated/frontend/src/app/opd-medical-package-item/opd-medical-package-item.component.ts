import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';

@Component({
  selector: 'app-opd-medical-package-item',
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="currentMedicalPackage" formControlName="currentMedicalPackage">
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to currentMedicalPackage not reproduced: size -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current">
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: size -->
      <button type="button" (click)="addToPackage()" [disabled]="submitting()">Add</button>
      <button type="button" (click)="removeFromPackage()" [disabled]="submitting()">Remove</button>
      <!-- TODO(widget): p:dataTable bound to medicalPackageItemController.serviceItems not emitted: table_attributes_unsupported (filteredValue, selection, selectionMode) -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to currentMedicalPackage: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class OpdMedicalPackageItemComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    currentMedicalPackage: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
  ) {}

  protected addToPackage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: medicalPackageItemController.addToPackage
    // business logic not yet extracted for addToPackage — see eir::uir's module docs
    console.warn("addToPackage: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeFromPackage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: medicalPackageItemController.removeFromPackage
    // business logic not yet extracted for removeFromPackage — see eir::uir's module docs
    console.warn("removeFromPackage: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
