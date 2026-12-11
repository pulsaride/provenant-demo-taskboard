import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { BillSearchApi } from '../api/bill-search.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { BillClassType, BillType } from '../api/models';

@Component({
  selector: 'app-all-transaction-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="clearSearchFIelds()" data-legacy-body>
      <!-- TODO(ui_text): template_not_carried:template_not_captured -->
      <!-- TODO(ui_text): define_without_template -->
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <div class="ui-messages ui-widget" aria-live="polite">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Departments</option>
        @for (item of loggableInstitutionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        @for (item of loggableDepartmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billType" formControlName="billType">
        <option [ngValue]="null">All Types</option>
        @for (item of billTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billClassType" formControlName="billClassType">
        <option [ngValue]="null">All Types</option>
        @for (item of billClassTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:autoComplete bound to user not emitted: entity_converter_not_proven:source_shape (inputStyle) -->
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Clear </button>
      <!-- TODO(widget): p:dataTable bound to billSearch.billSummeries not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(f:ajax event=dateSelect process=tblBills  cmbUser update=tblBills toDate fromDate) bound to fromDate: ajax_process_target_unresolved:tblBills -->
      <!-- TODO(f:ajax event=dateSelect process=tblBills cmbUser update=tblBills toDate fromDate) bound to toDate: ajax_process_target_unresolved:tblBills -->
    </form>
  `,
})
export class AllTransactionSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly loggableDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly billTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly billClassTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billClassType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected billSearch: { fromDate: string | null; toDate: string | null; billType: BillType | null; billClassType: BillClassType | null } = { fromDate: null, toDate: null, billType: null, billClassType: null };

  protected enumController: { billClassTypes: Record<string, string>[] } = { billClassTypes: [] };

  protected sessionController: { loggableDepartments: Record<string, string>[] } = { loggableDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly billSearchApi: BillSearchApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.billSearchApi.getFromDate().subscribe({
      next: (value) => { this.billSearch.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('billSearch.fromDate', error); },
    });
    this.billSearchApi.getToDate().subscribe({
      next: (value) => { this.billSearch.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('billSearch.toDate', error); },
    });
    this.sessionControllerApi.getLoggableDepartments().subscribe({
      next: (value) => { this.sessionController.loggableDepartments = value;  },
      error: (error: unknown) => { console.error('sessionController.loggableDepartments', error); },
    });
    this.billSearchApi.getBillType().subscribe({
      next: (value) => { this.billSearch.billType = value;  },
      error: (error: unknown) => { console.error('billSearch.billType', error); },
    });
    this.billSearchApi.getBillClassType().subscribe({
      next: (value) => { this.billSearch.billClassType = value;  },
      error: (error: unknown) => { console.error('billSearch.billClassType', error); },
    });
    this.enumControllerApi.getBillClassTypes().subscribe({
      next: (value) => { this.enumController.billClassTypes = value;  },
      error: (error: unknown) => { console.error('enumController.billClassTypes', error); },
    });
    this.sessionControllerApi.getLoggableDepartments().subscribe({
      next: (value) => { this.loggableDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('sessionController.loggableDepartments items', error); },
    });
    this.enumControllerApi.getBillTypes$2().subscribe({
      next: (value) => { this.billTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypes~2 items', error); },
    });
    this.enumControllerApi.getBillClassTypes().subscribe({
      next: (value) => { this.billClassTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billClassTypes items', error); },
    });
  }

  protected clearSearchFIelds(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: billSearch.clearSearchFIelds
    // business logic not yet extracted for clearSearchFIelds — see eir::uir's module docs
    console.warn("clearSearchFIelds: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
