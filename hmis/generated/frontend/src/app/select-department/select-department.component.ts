import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerSelectDepartmentRequest } from '../api/models';

@Component({
  selector: 'app-select-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="selectDepartment()">
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div style="position: fixed; top: 0; right: 0; bottom: 0; left: 0; overflow: auto; background-color: rgba(211, 211, 211,0.7);">
        <div class="d-flex justify-content-center align-items-center w-100 px-3" style="min-height: 100%;">
          <div class="card shadow-lg p-3 p-md-5 w-100 select-dept-card">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="department" formControlName="department">
              @for (item of departmentsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to department not reproduced: child:p:column, class, filter, filterMatchMode, filterPlaceholder, panelStyleClass, validation_message:requiredMessage, var -->
            <button type="submit" [disabled]="submitting()">Select</button>
          </div>
        </div>
      </div>
    </form>
  `,
})
export class SelectDepartmentComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Department>); not extracted yet
  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    department: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly dialogHost: DialogHost,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  protected selectDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/resources/ezcomp/select_department.xhtml)
    const body = { department: this.form.getRawValue().department } as unknown as SessionControllerSelectDepartmentRequest;
    this.sessionControllerApi.selectDepartment(body).subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('selectDepartment', error);
        this.submitting.set(false);
      },
    });
  }

  /** The ids a server answer asks to re-render; an id this screen does not hold is ignored. */
  private reloadTarget(id: string): void {
    switch (id.split(':').pop()) {
      default:
        break;
    }
  }
}
