import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { TransferIssueDirectControllerApi } from '../api/transfer-issue-direct-controller.api';
import { TransferIssueDirectControllerRecentToDepartmentsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-transfer-issue-direct-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDepartment" type="text" autocomplete="off" placeholder="Type to search departments..." [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, inputStyleClass -->
      <button type="button" (click)="processTransferIssue()" [disabled]="submitting()">Proceed with Selected Department</button>
      @for (dept of transferIssueDirectController.recentToDepartments; track $index) {
      <!-- TODO(widget): p:command bound to selectFromRecentDepartment not emitted: row_command_not_carried:row_argument -->
      <!-- TODO(widget): p:commandButton bound to name not emitted: widget_not_proven -->
      }
      <!-- TODO(widget): output bound to transferIssueDirectController.issuedBill.fromDepartment.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferIssueDirectController.issuedBill.toDepartment.name not emitted: endpoint_not_available -->
      <button type="button" (click)="changeDepartment()" [disabled]="submitting()">Change Department</button>
      <button type="button" (click)="settleDirectIssue()" [disabled]="submitting()">Settle Issue</button>
      <label>Medicines/Devices</label>
      <!-- TODO(widget): p:autoComplete bound to stockDto not emitted: entity_converter_not_proven:source_shape (accesskey, converter, maxResults, queryDelay, scrollHeight) -->
      <label>Quantity</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" (keyup)="ajax_qty_keyup()" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: accesskey, autocomplete -->
      <label>&#160;</label>
      <button type="button" (click)="addNewBillItem()" [disabled]="submitting()">Add</button>
      <label>Transfer Rate</label>
      <!-- TODO(widget): p:inputText bound to transferRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Transfer Value</label>
      <!-- TODO(widget): p:inputText bound to billItemValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:dataTable bound to transferIssueDirectController.billItems not emitted: table_attributes_unsupported (column:class, column:rendered, editable, sortBy) -->
      <!-- TODO(widget): output bound to transferIssueDirectController.issuedBill.fromDepartment.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferIssueDirectController.issuedBill.toDepartment.name not emitted: endpoint_not_available -->
      <label class="form-label fw-bold text-danger">Receiving Staff</label>
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(widget): output bound to transferIssueDirectController.issuedBill.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to transferIssueDirectController.issuedBill.billFinanceDetails.totalCostValue not emitted: endpoint_not_available -->
      <label class="form-label fw-bold text-danger">Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" placeholder="Enter comments about this transfer..." rows="4"></textarea>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">Requested List</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Direct Issue</button>
      <dialog id="dlg_transferIssueDirectDepartmentConfigDialog">
        <header>Transfer Issue Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header"> Transfer Issue Paper Settings </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="transferIssueA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="transferIssueA4Paper" type="checkbox" formControlName="transferIssueA4Paper" />
                  <small class="form-text text-muted d-block">Standard A4 paper format (transferIssue component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssueA4PaperDetailed" class="ms-2">A4 Paper Format Detailed</label>
                  <input id="transferIssueA4PaperDetailed" type="checkbox" formControlName="transferIssueA4PaperDetailed" />
                  <small class="form-text text-muted d-block">A4 detailed format (transferIssue_detailed component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssueCustom1" class="ms-2">Letter Paper Format Custom 1</label>
                  <input id="transferIssueCustom1" type="checkbox" formControlName="transferIssueCustom1" />
                  <small class="form-text text-muted d-block">Custom Letter size paper format (transferIssue_custom_1_letter component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssuePosPaper" class="ms-2">POS Paper Format</label>
                  <input id="transferIssuePosPaper" type="checkbox" formControlName="transferIssuePosPaper" />
                  <small class="form-text text-muted d-block">Point of Sale receipt format (Pharmacy_department_Issue_pos_bill component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssuePosHeaderPaper" class="ms-2">POS Paper with Header</label>
                  <input id="transferIssuePosHeaderPaper" type="checkbox" formControlName="transferIssuePosHeaderPaper" />
                  <small class="form-text text-muted d-block">POS format with institutional header (saleBill_Header_Transfer component)</small>
                </div>
                <div class="mb-3">
                  <label for="transferIssueTemplate" class="ms-2">Template Format</label>
                  <input id="transferIssueTemplate" type="checkbox" formControlName="transferIssueTemplate" />
                  <small class="form-text text-muted d-block">Custom template receipt format (pharmacy_transfer_issue_receipt component)</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="transferIssueDirectDepartmentConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveTransferIssueConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_transferIssueDirectDepartmentConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-transfer-request-list">pharmacy-transfer-request-list</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;transferIssueDirectController.calculateCurrentBillItemValue&#125; update=txtQty focusQty rateValuePanel) bound to transferIssueDirectController.stockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-icon-only mx-3 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to transferIssueDirectController.displayItemDetails: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;transferIssueDirectDepartmentConfigDialog&#39;).show();) bound to offset:31730: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=transferIssueDirectDepartmentConfigForm) bound to offset:34570: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferIssueDirectDepartmentConfigDialog&#39;).hide(); return false;) bound to offset:39552: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;transferIssueDirectDepartmentConfigDialog&#39;).hide(); return false;) bound to offset:39552: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyTransferIssueDirectDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    toDepartment: [''],
    qty: [0],
    comments: [''],
    transferIssueA4Paper: [false],
    transferIssueA4PaperDetailed: [false],
    transferIssueCustom1: [false],
    transferIssuePosPaper: [false],
    transferIssuePosHeaderPaper: [false],
    transferIssueTemplate: [false],
  });


  protected transferIssueDirectController: { qty: number | null; transferRate: number | null; billItemValue: number | null; recentToDepartments: TransferIssueDirectControllerRecentToDepartmentsView[] } = { qty: null, transferRate: null, billItemValue: null, recentToDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly transferIssueDirectControllerApi: TransferIssueDirectControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_transfer_issue_direct_department.xhtml@31343)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method selectFromRecentDepartment(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_transfer_issue_direct_department.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.transferIssueDirectControllerApi.getQty().subscribe({
      next: (value) => { this.transferIssueDirectController.qty = value; /* TODO(read): scalar_control_not_proven: transferIssueDirectController.qty */ },
      error: (error: unknown) => { console.error('transferIssueDirectController.qty', error); },
    });
    this.transferIssueDirectControllerApi.getTransferRate().subscribe({
      next: (value) => { this.transferIssueDirectController.transferRate = value;  },
      error: (error: unknown) => { console.error('transferIssueDirectController.transferRate', error); },
    });
    this.transferIssueDirectControllerApi.getBillItemValue().subscribe({
      next: (value) => { this.transferIssueDirectController.billItemValue = value;  },
      error: (error: unknown) => { console.error('transferIssueDirectController.billItemValue', error); },
    });
    this.transferIssueDirectControllerApi.getRecentToDepartments().subscribe({
      next: (value) => { this.transferIssueDirectController.recentToDepartments = value;  },
      error: (error: unknown) => { console.error('transferIssueDirectController.recentToDepartments', error); },
    });
  }

  protected processTransferIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: transferIssueDirectController.processTransferIssue
    // business logic not yet extracted for processTransferIssue — see eir::uir's module docs
    console.warn("processTransferIssue: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_transfer_issue_direct_department.xhtml)
    this.submitting.set(false);
  }

  protected changeDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: transferIssueDirectController.changeDepartment
    // business logic not yet extracted for changeDepartment — see eir::uir's module docs
    console.warn("changeDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleDirectIssue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: transferIssueDirectController.settleDirectIssue
    // business logic not yet extracted for settleDirectIssue — see eir::uir's module docs
    console.warn("settleDirectIssue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: transferIssueDirectController.addNewBillItem
    // business logic not yet extracted for addNewBillItem — see eir::uir's module docs
    console.warn("addNewBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.transferIssueDirectControllerApi.makeNull().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveTransferIssueConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveTransferIssueConfig
    // business logic not yet extracted for saveTransferIssueConfig — see eir::uir's module docs
    console.warn("saveTransferIssueConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_qty_keyup(): void {
    if (this.form.controls['qty'].invalid) {
      this.form.controls['qty'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_needs_form_body for transferIssueDirectController.calculateCurrentBillItemValue
  }

  protected show_transferIssueDirectDepartmentConfigDialog(): void {
    (document.getElementById('dlg_transferIssueDirectDepartmentConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_transferIssueDirectDepartmentConfigDialog(): void {
    (document.getElementById('dlg_transferIssueDirectDepartmentConfigDialog') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_toDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_toDepartment = signal<string>('');

  protected suggest_toDepartment(text: string): void {
    this.label_toDepartment.set(text);
    this.form.get('toDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_toDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_toDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_toDepartment(suggestion: Record<string, string>): void {
    this.label_toDepartment.set(suggestion['label']);
    this.form.get('toDepartment')?.setValue(suggestion['value']);
    this.suggestions_toDepartment.set([]);
  }

  protected blur_toDepartment(): void {
    this.suggestions_toDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('toDepartment')?.value === '') {
      this.label_toDepartment.set('');
    }
  }
}
