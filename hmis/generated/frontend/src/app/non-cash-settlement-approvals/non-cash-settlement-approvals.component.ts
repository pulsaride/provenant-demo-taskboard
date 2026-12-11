import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { NonCashSettlementApprovalControllerApi } from '../api/non-cash-settlement-approval-controller.api';
import { RequestStatus } from '../api/models';

@Component({
  selector: 'app-non-cash-settlement-approvals',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="search()" data-legacy-body>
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
      <div class="ui-messages ui-widget" aria-live="polite" id="msgs">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="status" formControlName="status">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of statusesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: inputStyleClass -->
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to nonCashSettlementApprovalController.requests not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to nonCashSettlementApprovalController.selectedPayments not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="rejectReason" formControlName="rejectReason" class="w-100 mb-3" placeholder="Reason (required to reject)" rows="2"></textarea>
      <!-- TODO(widget): p:command bound to approve not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:command bound to reject not emitted: command_script_not_carried:onclick -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=ncsApprovalForm) bound to nonCashSettlementApprovalController.search: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=ncsApprovalForm) bound to nonCashSettlementApprovalController.select: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=if(!confirm(&#39;Reject this settlement request?&#39;)) return false; process=&#64;this rejectReason update=ncsApprovalForm) bound to nonCashSettlementApprovalController.reject: ajax_process_search_expression:&#64;this rejectReason -->
    </form>
  `,
})
export class NonCashSettlementApprovalsComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly statusesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    status: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [''],
    rejectReason: [''],
  });


  protected nonCashSettlementApprovalController: { status: RequestStatus | null; statuses: Record<string, string>[]; fromDate: string | null; toDate: string | null; selectedTotal: number | null; rejectReason: string | null } = { status: null, statuses: [], fromDate: null, toDate: null, selectedTotal: null, rejectReason: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly nonCashSettlementApprovalControllerApi: NonCashSettlementApprovalControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.nonCashSettlementApprovalControllerApi.getStatus().subscribe({
      next: (value) => { this.nonCashSettlementApprovalController.status = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('nonCashSettlementApprovalController.status', error); },
    });
    this.nonCashSettlementApprovalControllerApi.getStatuses().subscribe({
      next: (value) => { this.nonCashSettlementApprovalController.statuses = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('nonCashSettlementApprovalController.statuses', error); },
    });
    this.nonCashSettlementApprovalControllerApi.getFromDate().subscribe({
      next: (value) => { this.nonCashSettlementApprovalController.fromDate = value; /* TODO(read): scalar_control_not_proven: nonCashSettlementApprovalController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('nonCashSettlementApprovalController.fromDate', error); },
    });
    this.nonCashSettlementApprovalControllerApi.getToDate().subscribe({
      next: (value) => { this.nonCashSettlementApprovalController.toDate = value; /* TODO(read): scalar_control_not_proven: nonCashSettlementApprovalController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('nonCashSettlementApprovalController.toDate', error); },
    });
    this.nonCashSettlementApprovalControllerApi.getSelectedTotal().subscribe({
      next: (value) => { this.nonCashSettlementApprovalController.selectedTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('nonCashSettlementApprovalController.selectedTotal', error); },
    });
    this.nonCashSettlementApprovalControllerApi.getRejectReason().subscribe({
      next: (value) => { this.nonCashSettlementApprovalController.rejectReason = value; if (value != null) { this.form.patchValue({ rejectReason: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('nonCashSettlementApprovalController.rejectReason', error); },
    });
    this.nonCashSettlementApprovalControllerApi.getStatuses().subscribe({
      next: (value) => { this.statusesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('nonCashSettlementApprovalController.statuses items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('status', this.statusesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected search(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: nonCashSettlementApprovalController.search
    // business logic not yet extracted for search — see eir::uir's module docs
    console.warn("search: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}
