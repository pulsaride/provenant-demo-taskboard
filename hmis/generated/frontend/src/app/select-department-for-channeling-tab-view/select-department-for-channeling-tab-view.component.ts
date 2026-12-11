import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { DialogHost } from '../ui/dialog-host';
import { SessionControllerApi } from '../api/session-controller.api';
import { SessionControllerSelectDepartmentForChannelingTabViewRequest } from '../api/models';

@Component({
  selector: 'app-select-department-for-channeling-tab-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="selectDepartmentForChannelingTabView()">
      <div class="d-flex justify-content-center align-items-center w-100" style="background-color: rgba(211, 211, 211,0.7); height: 100vh;">
        <div class="card shadow-lg p-5 w-100" style="background-color: rgba(255, 255, 255, 0.9);">
          <div class="text-black text-center p-3 w-100" style="font-size: 16pt;font-weight: bolder">
            <div class=" w-100 d-flex justify-content-center align-items-center my-2 p-1"><!-- TODO(ui_text): image_not_carried:src_not_proven --></div>
            <p>Select Department</p>
          </div>
          <div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="department" formControlName="department">
              @for (item of departmentsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to department not reproduced: child:p:column, class, filter, filterMatchMode, filterPlaceholder, validation_message:requiredMessage, var -->
            <!-- TODO(ui_text): text_expression_not_carried -->
            <!-- TODO(ui_text): text_expression_not_carried -->
          </div>
          <div class="mt-4">
            <button type="submit" [disabled]="submitting()">Select</button>
          </div>
        </div>
      </div>
    </form>
  `,
})
export class SelectDepartmentForChannelingTabViewComponent {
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

  protected selectDepartmentForChannelingTabView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome "/channel/channel_queue.xhtml?faces-redirect=true" -> /channel-queue; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/resources/ezcomp/select_department_for_channeling_tab_view.xhtml)
    // TODO(nav): outcome "/login?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/resources/ezcomp/select_department_for_channeling_tab_view.xhtml)
    const body = { department: this.form.getRawValue().department } as unknown as SessionControllerSelectDepartmentForChannelingTabViewRequest;
    this.sessionControllerApi.selectDepartmentForChannelingTabView(body).subscribe({
      next: (answer) => {
        this.dialogHost.run(answer, { onReturn: () => {  }, update: (id) => { this.reloadTarget(id); } });
        this.gates.reread();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('selectDepartmentForChannelingTabView', error);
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
