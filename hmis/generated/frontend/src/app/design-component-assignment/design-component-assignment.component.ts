import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-design-component-assignment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveOrUpdate()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to designComponent not emitted: entity_converter_not_proven:converter_attribute (child:f:converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="processDefinition" formControlName="processDefinition">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="processStepDefinition" formControlName="processStepDefinition">
        @for (item of itemsOptions2(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="processStepActionDefinition" formControlName="processStepActionDefinition">
        @for (item of itemsOptions3(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="submit" class="mt-3" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): call bound to designComponentAssignmentController.delete not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action update=assignmentsTable) bound to designComponentAssignmentController.saveOrUpdate: ajax_update_target_static:assignmentsTable -->
      <!-- TODO(p:commandButton event=action update=assignmentsTable) bound to designComponentAssignmentController.saveOrUpdate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=assignmentsTable) bound to designComponentAssignmentController.delete: ajax_update_target_static:assignmentsTable -->
      <!-- TODO(p:commandButton event=action update=assignmentsTable) bound to designComponentAssignmentController.delete: ajax_owner_not_emitted -->
    </form>
  `,
})
export class DesignComponentAssignmentComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<ProcessDefinition>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<ProcessStepDefinition>); not extracted yet
  protected readonly itemsOptions2 = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<ProcessStepActionDefinition>); not extracted yet
  protected readonly itemsOptions3 = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    processDefinition: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    processStepDefinition: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    processStepActionDefinition: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method delete(path): argument binding unproven, no call emitted (source: src/main/webapp/forms/design_component_assignment.xhtml)

  protected saveOrUpdate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: designComponentAssignmentController.saveOrUpdate
    // business logic not yet extracted for saveOrUpdate — see eir::uir's module docs
    console.warn("saveOrUpdate: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/forms/design_component_assignment.xhtml)
    this.submitting.set(false);
  }
}
