import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ProcessControllerApi } from '../api/process-controller.api';
import { ProcessControllerProcessStepDefinitionView } from '../api/models';

@Component({
  selector: 'app-initiate-step',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="completeProcessStepInstance()">
      <!-- TODO(ui_text): layout_incomplete_row -->
      <label>Process</label>
      <span>{{ displayValues.name }}</span>
      <label>Step</label>
      <span>{{ displayValues.name }}</span>
      <label>Action</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="processStepActionDefinition" formControlName="processStepActionDefinition">
        <option [ngValue]="null">Select</option>
        @for (item of processStepActionDefinitionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to processStepActionDefinition not reproduced: class, filter, filterMatchMode -->
      <button type="submit" [disabled]="submitting()">Complete </button>
    </form>
  `,
})
export class InitiateStepComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<ProcessStepActionDefinition>); not extracted yet
  protected readonly processStepActionDefinitionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    processStepActionDefinition: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected processController: { processStepDefinition: ProcessControllerProcessStepDefinitionView | null } = { processStepDefinition: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly processControllerApi: ProcessControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.processControllerApi.getProcessStepDefinition().subscribe({
      next: (value) => { this.processController.processStepDefinition = value;  },
      error: (error: unknown) => { console.error('processController.processStepDefinition', error); },
    });
  }

  protected completeProcessStepInstance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:as_string_shape: processController.completeProcessStepInstance
    // business logic not yet extracted for completeProcessStepInstance — see eir::uir's module docs
    console.warn("completeProcessStepInstance: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/resources/ezcomp/process/initiate_step.xhtml)
    this.submitting.set(false);
  }
}
