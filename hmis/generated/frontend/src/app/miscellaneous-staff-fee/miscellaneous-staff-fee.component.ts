import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { MiscellaneousStaffFeeControllerApi } from '../api/miscellaneous-staff-fee-controller.api';
import { MiscellaneousStaffFeeControllerCurrentBillView } from '../api/models';

@Component({
  selector: 'app-miscellaneous-staff-fee',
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
      <div class="ui-growl ui-widget" id="growl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:autoComplete bound to selectedStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedPaymentCategory" formControlName="selectedPaymentCategory">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedPaymentCategory not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:inputNumber bound to feeAmount not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="feeDescription" formControlName="feeDescription" class="w-100" cols="50" maxlength="500" placeholder="Enter the reason for this payment item" rows="3"></textarea>
      <button type="button" (click)="addPaymentItem()" [disabled]="submitting()">Add Payment Item</button>
      <button type="button" (click)="clearCurrentEntry()" [disabled]="submitting()">Clear Entry</button>
      <!-- TODO(widget): p:dataTable bound to miscellaneousStaffFeeController.tempPaymentItems not emitted: endpoint_not_available -->
      <button type="button" (click)="ask(confirmDialog, 'Confirmation', 'Create bill with all payment items?', 'finalizeBill')" [disabled]="submitting()">finalizeBill</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="ask(confirmDialog, 'Confirmation', 'Cancel all payment items?', 'clearForm')" [disabled]="submitting()">clearForm</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:width -->
      <span>{{ miscellaneousStaffFeeController.currentBill?.deptId }}</span>
      <button type="button" (click)="createNew()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="backToForm()" [disabled]="submitting()">Back</button>
      <dialog id="dlg_miscStaffFeeConfigDialog">
        <header>Miscellaneous Staff Fee Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Paper Format Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="miscStaffFeeA4Paper" class="ms-2">A4 Paper Format</label>
                  <input id="miscStaffFeeA4Paper" type="checkbox" formControlName="miscStaffFeeA4Paper" />
                  <small class="form-text text-muted d-block">Standard A4 size format with full details and signature sections (210mm x 297mm)</small>
                </div>
                <div class="mb-3">
                  <label for="miscStaffFeeFiveFivePaper" class="ms-2">Five Inch (5.5&quot;) Paper Format</label>
                  <input id="miscStaffFeeFiveFivePaper" type="checkbox" formControlName="miscStaffFeeFiveFivePaper" />
                  <small class="form-text text-muted d-block">Medium-sized format suitable for receipts and vouchers (140mm width)</small>
                </div>
                <div class="mb-3">
                  <label for="miscStaffFeePosPaper" class="ms-2">POS Paper Format</label>
                  <input id="miscStaffFeePosPaper" type="checkbox" formControlName="miscStaffFeePosPaper" />
                  <small class="form-text text-muted d-block">Compact thermal receipt format for POS printers (80mm width)</small>
                </div>
                <div class="alert alert-info mt-3" role="alert"><i class="fas fa-info-circle"></i>&ngsp;<strong>Note:</strong> You can enable multiple formats. The system will display all selected formats for printing. </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="miscStaffFeeConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" class="ui-button-success" (click)="saveMiscStaffFeeConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_miscStaffFeeConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action update=formMiscFee:growl formMiscFee:panelPaymentItems formMiscFee:acStaff formMiscFee:cmbPaymentCategory formMiscFee:txtAmount formMiscFee:txtDescription) bound to miscellaneousStaffFeeController.addPaymentItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=formMiscFee:panelPaymentItems formMiscFee:growl) bound to miscellaneousStaffFeeController.removePaymentItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;miscStaffFeeConfigDialog&#39;).show();) bound to offset:14466: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=formMiscFee) bound to miscellaneousStaffFeeController.createNew: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=formMiscFee) bound to miscellaneousStaffFeeController.backToForm: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=miscStaffFeeConfigForm) bound to offset:17770: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;miscStaffFeeConfigDialog&#39;).hide(); return false;) bound to offset:22822: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;miscStaffFeeConfigDialog&#39;).hide(); return false;) bound to offset:22822: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class MiscellaneousStaffFeeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    selectedPaymentCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    feeDescription: [''],
    miscStaffFeeA4Paper: [false],
    miscStaffFeeFiveFivePaper: [false],
    miscStaffFeePosPaper: [false],
  });


  protected miscellaneousStaffFeeController: { feeAmount: number | null; feeDescription: string | null; totalAmount: number | null; currentBill: MiscellaneousStaffFeeControllerCurrentBillView | null } = { feeAmount: null, feeDescription: null, totalAmount: null, currentBill: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly miscellaneousStaffFeeControllerApi: MiscellaneousStaffFeeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.miscellaneousStaffFeeControllerApi.getFeeAmount().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.feeAmount = value;  },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.feeAmount', error); },
    });
    this.miscellaneousStaffFeeControllerApi.getFeeDescription().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.feeDescription = value; if (value != null) { this.form.patchValue({ feeDescription: value }); } },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.feeDescription', error); },
    });
    this.miscellaneousStaffFeeControllerApi.getTotalAmount().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.totalAmount = value;  },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.totalAmount', error); },
    });
    this.miscellaneousStaffFeeControllerApi.getCurrentBill().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.currentBill = value;  },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.currentBill', error); },
    });
  }

  protected addPaymentItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: miscellaneousStaffFeeController.addPaymentItem
    // business logic not yet extracted for addPaymentItem — see eir::uir's module docs
    console.warn("addPaymentItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearCurrentEntry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.miscellaneousStaffFeeControllerApi.clearCurrentEntry().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_cmbPaymentCategory();
        this.reload_txtAmount();
        this.reload_txtDescription();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('clearCurrentEntry', error);
        this.submitting.set(false);
      },
    });
  }

  protected finalizeBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.miscellaneousStaffFeeControllerApi.finalizeBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_formMiscFee();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('finalizeBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected clearForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.miscellaneousStaffFeeControllerApi.clearForm().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_formMiscFee();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('clearForm', error);
        this.submitting.set(false);
      },
    });
  }

  protected createNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: miscellaneousStaffFeeController.createNew
    // business logic not yet extracted for createNew — see eir::uir's module docs
    console.warn("createNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected backToForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: miscellaneousStaffFeeController.backToForm
    // business logic not yet extracted for backToForm — see eir::uir's module docs
    console.warn("backToForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveMiscStaffFeeConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveMiscStaffFeeConfig
    // business logic not yet extracted for saveMiscStaffFeeConfig — see eir::uir's module docs
    console.warn("saveMiscStaffFeeConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_cmbPaymentCategory(): void {
  }

  private reload_formMiscFee(): void {
    this.miscellaneousStaffFeeControllerApi.getCurrentBill().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.currentBill = value;  },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.currentBill', error); },
    });
    this.miscellaneousStaffFeeControllerApi.getFeeAmount().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.feeAmount = value;  },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.feeAmount', error); },
    });
    this.miscellaneousStaffFeeControllerApi.getFeeDescription().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.feeDescription = value; if (value != null) { this.form.patchValue({ feeDescription: value }); } },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.feeDescription', error); },
    });
    this.miscellaneousStaffFeeControllerApi.getTotalAmount().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.totalAmount = value;  },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.totalAmount', error); },
    });
  }

  private reload_txtAmount(): void {
    this.miscellaneousStaffFeeControllerApi.getFeeAmount().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.feeAmount = value;  },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.feeAmount', error); },
    });
  }

  private reload_txtDescription(): void {
    this.miscellaneousStaffFeeControllerApi.getFeeDescription().subscribe({
      next: (value) => { this.miscellaneousStaffFeeController.feeDescription = value; if (value != null) { this.form.patchValue({ feeDescription: value }); } },
      error: (error: unknown) => { console.error('miscellaneousStaffFeeController.feeDescription', error); },
    });
  }

  protected show_miscStaffFeeConfigDialog(): void {
    (document.getElementById('dlg_miscStaffFeeConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_miscStaffFeeConfigDialog(): void {
    (document.getElementById('dlg_miscStaffFeeConfigDialog') as HTMLDialogElement | null)?.close();
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      case 'finalizeBill':
        this.finalizeBill();
        break;
      case 'clearForm':
        this.clearForm();
        break;
      default:
        break;
    }
  }
}
