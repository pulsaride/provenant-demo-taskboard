import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SearchControllerApi } from '../api/search-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-token-opd-token',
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
      <!-- TODO(widget): p:selectOneListbox bound to staff not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="counter" formControlName="counter">
        <option [ngValue]="null">Any</option>
        @for (item of loggableSubDepartmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to counter not reproduced: class -->
      <button type="button" (click)="settleOpdToken()" [disabled]="submitting()">Create Token</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="currentBillId" type="text" formControlName="currentBillId" class="w-100" placeholder="Enter Bill ID or Click here to Scan" />
      <button type="button" (click)="settleBillByBarcode()" [disabled]="submitting()">Search For Settle </button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to opdTokenController.staff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class TokenOpdTokenComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly loggableSubDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    counter: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    currentBillId: [0],
  });


  protected searchController: { currentBillId: number | null } = { currentBillId: null };

  protected sessionController: { loggableSubDepartments: Record<string, string>[] } = { loggableSubDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.sessionController.loggableSubDepartments = value;  },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments', error); },
    });
    this.searchControllerApi.getCurrentBillId().subscribe({
      next: (value) => { this.searchController.currentBillId = value; /* TODO(read): scalar_control_not_proven: searchController.currentBillId */ },
      error: (error: unknown) => { console.error('searchController.currentBillId', error); },
    });
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.loggableSubDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments items', error); },
    });
  }

  protected settleOpdToken(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: opdTokenController.settleOpdToken
    // business logic not yet extracted for settleOpdToken — see eir::uir's module docs
    console.warn("settleOpdToken: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/token/opd_token.xhtml)
    this.submitting.set(false);
  }

  protected settleBillByBarcode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: searchController.settleBillByBarcode
    // business logic not yet extracted for settleBillByBarcode — see eir::uir's module docs
    console.warn("settleBillByBarcode: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/token/opd_token.xhtml)
    this.submitting.set(false);
  }
}
