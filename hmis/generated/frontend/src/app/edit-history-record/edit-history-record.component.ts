import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CollectingCentreControllerApi } from '../api/collecting-centre-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { CollectingCentreControllerFixAllRemainingRecordsRequest, CollectingCentreControllerFixEndingBalanceRequest, CollectingCentreControllerFixStartingBalanceFromLastEntryRequest, CollectingCentreControllerSaveAgentHistoryAndNavigateBackToCcStatementRequest, CollectingCentreControllerSaveAgentHistoryAndNavigateToNextRecordRequest } from '../api/models';

@Component({
  selector: 'app-edit-history-record',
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
      <!-- TODO(widget): call bound to collectingCentreController.navigateToEditPreviousCollectingCentreBalanceEntry not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to collectingCentreController.navigateToEditNextCollectingCentreBalanceEntry not emitted: endpoint_not_available -->
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.code }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="balanceBeforeTransaction" type="text" formControlName="balanceBeforeTransaction" />
      <button type="button" (click)="fixStartingBalanceFromLastEntry()" [disabled]="submitting()">Update Balance from Last Record</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="transactionValue" type="text" formControlName="transactionValue" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="balanceAfterTransaction" type="text" formControlName="balanceAfterTransaction" />
      <button type="button" (click)="fixEndingBalance()" [disabled]="submitting()">Fix Ending Balance</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="historyType" formControlName="historyType">
        @for (item of historyTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <button type="button" (click)="fixAllRemainingRecords()" [disabled]="submitting()">Fix All Remaining Records</button>
      <button type="button" (click)="saveAgentHistoryAndNavigateBackToCcStatement()" [disabled]="submitting()">Update History and Back to Statement</button>
      <button type="button" (click)="saveAgentHistoryAndNavigateToNextRecord()" [disabled]="submitting()">Save and Next</button>
      <button type="button" (click)="navigateToCollectingCenter()" [disabled]="submitting()">Edit Collecting Centre</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to institution not emitted: widget_not_proven -->
    </form>
  `,
})
export class EditHistoryRecordComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly historyTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; code: string } = { name: '', code: '' };
  protected readonly form = this.fb.nonNullable.group({
    balanceBeforeTransaction: [0],
    transactionValue: [0],
    balanceAfterTransaction: [0],
    historyType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { historyTypes: Record<string, string>[] } = { historyTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly collectingCentreControllerApi: CollectingCentreControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToEditNextCollectingCentreBalanceEntry(path): argument binding unproven, no call emitted (source: src/main/webapp/collecting_centre/dev/edit_history_record.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToEditPreviousCollectingCentreBalanceEntry(path): argument binding unproven, no call emitted (source: src/main/webapp/collecting_centre/dev/edit_history_record.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getHistoryTypes().subscribe({
      next: (value) => { this.enumController.historyTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.historyTypes', error); },
    });
    this.enumControllerApi.getHistoryTypes().subscribe({
      next: (value) => { this.historyTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.historyTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('historyType', this.historyTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected fixStartingBalanceFromLastEntry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { agentHistoryBalanceAfterTransaction: this.form.getRawValue().balanceAfterTransaction, agentHistoryBalanceBeforeTransaction: this.form.getRawValue().balanceBeforeTransaction, agentHistoryHistoryType: this.form.getRawValue().historyType, agentHistoryTransactionValue: this.form.getRawValue().transactionValue } as unknown as CollectingCentreControllerFixStartingBalanceFromLastEntryRequest;
    this.collectingCentreControllerApi.fixStartingBalanceFromLastEntry(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fixStartingBalanceFromLastEntry', error);
        this.submitting.set(false);
      },
    });
  }

  protected fixEndingBalance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { agentHistoryBalanceAfterTransaction: this.form.getRawValue().balanceAfterTransaction, agentHistoryBalanceBeforeTransaction: this.form.getRawValue().balanceBeforeTransaction, agentHistoryHistoryType: this.form.getRawValue().historyType, agentHistoryTransactionValue: this.form.getRawValue().transactionValue } as unknown as CollectingCentreControllerFixEndingBalanceRequest;
    this.collectingCentreControllerApi.fixEndingBalance(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fixEndingBalance', error);
        this.submitting.set(false);
      },
    });
  }

  protected fixAllRemainingRecords(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/dev/edit_history_record.xhtml)
    const body = { agentHistoryBalanceAfterTransaction: this.form.getRawValue().balanceAfterTransaction, agentHistoryBalanceBeforeTransaction: this.form.getRawValue().balanceBeforeTransaction, agentHistoryHistoryType: this.form.getRawValue().historyType, agentHistoryTransactionValue: this.form.getRawValue().transactionValue } as unknown as CollectingCentreControllerFixAllRemainingRecordsRequest;
    this.collectingCentreControllerApi.fixAllRemainingRecords(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fixAllRemainingRecords', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveAgentHistoryAndNavigateBackToCcStatement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/dev/edit_history_record.xhtml)
    const body = { agentHistoryBalanceAfterTransaction: this.form.getRawValue().balanceAfterTransaction, agentHistoryBalanceBeforeTransaction: this.form.getRawValue().balanceBeforeTransaction, agentHistoryHistoryType: this.form.getRawValue().historyType, agentHistoryTransactionValue: this.form.getRawValue().transactionValue } as unknown as CollectingCentreControllerSaveAgentHistoryAndNavigateBackToCcStatementRequest;
    this.collectingCentreControllerApi.saveAgentHistoryAndNavigateBackToCcStatement(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveAgentHistoryAndNavigateBackToCcStatement', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveAgentHistoryAndNavigateToNextRecord(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/collecting_centre/dev/edit_history_record.xhtml)
    const body = { agentHistoryBalanceAfterTransaction: this.form.getRawValue().balanceAfterTransaction, agentHistoryBalanceBeforeTransaction: this.form.getRawValue().balanceBeforeTransaction, agentHistoryHistoryType: this.form.getRawValue().historyType, agentHistoryTransactionValue: this.form.getRawValue().transactionValue } as unknown as CollectingCentreControllerSaveAgentHistoryAndNavigateToNextRecordRequest;
    this.collectingCentreControllerApi.saveAgentHistoryAndNavigateToNextRecord(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveAgentHistoryAndNavigateToNextRecord', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCollectingCenter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCollectingCenter().subscribe({
      next: () => {
        void this.router.navigateByUrl('/collecting-centre');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCollectingCenter', error);
        this.submitting.set(false);
      },
    });
  }
}
